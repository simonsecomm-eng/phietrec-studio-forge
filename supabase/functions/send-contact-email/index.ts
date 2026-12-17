import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { Resend } from "npm:resend@4.0.0";
import { z } from "npm:zod@3";

const BodySchema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(1).max(50),
  serviceType: z.string().trim().max(100).optional().default(""),
  preferredDate: z.string().trim().max(40).optional().default(""),
  projectDescription: z.string().trim().min(1).max(5000),
  marketingConsent: z.boolean().optional().default(false),
  type: z.enum(["contact", "reservation"]).optional().default("contact"),
  language: z.enum(["pl", "nl"]).optional().default("pl"),
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const esc = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return json({ success: false, error: "Method not allowed" }, 405);
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return json({ success: false, error: "Invalid JSON" }, 400);
  }

  const parsed = BodySchema.safeParse(raw);
  if (!parsed.success) {
    return json({ success: false, error: parsed.error.flatten().fieldErrors }, 400);
  }
  const data = parsed.data;

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  // 1. Save the submission first, so it survives any email failure.
  const { data: row, error: insertError } = await supabase
    .from("contact_submissions")
    .insert({
      form_type: data.type,
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      phone: data.phone,
      service_type: data.serviceType || null,
      preferred_date: data.preferredDate || null,
      message: data.projectDescription,
      marketing_consent: data.marketingConsent,
      language: data.language,
    })
    .select("id")
    .single();

  if (insertError || !row) {
    console.error("Failed to store contact submission:", insertError?.message);
    return json({ success: false, error: "Could not save submission" }, 500);
  }

  // 2. Try the emails; a failure here never loses the stored submission.
  let emailError: string | null = null;
  try {
    const apiKey = Deno.env.get("RESEND_API_KEY");
    if (!apiKey) throw new Error("RESEND_API_KEY is not set");
    const resend = new Resend(apiKey);

    const isReservation = data.type === "reservation";
    const fullName = esc(`${data.firstName} ${data.lastName}`);
    const subject = isReservation
      ? `Nowa rezerwacja - ${data.firstName} ${data.lastName}`
      : `Nowa wiadomość - ${data.firstName} ${data.lastName}`;

    const emailContent = `
      <h2>${isReservation ? "Nowa rezerwacja studia" : "Nowa wiadomość kontaktowa"}</h2>

      <h3>Dane kontaktowe:</h3>
      <ul>
        <li><strong>Imię i nazwisko:</strong> ${fullName}</li>
        <li><strong>Email:</strong> ${esc(data.email)}</li>
        <li><strong>Telefon:</strong> ${esc(data.phone)}</li>
      </ul>

      ${isReservation && data.serviceType ? `
        <h3>Szczegóły rezerwacji:</h3>
        <ul>
          <li><strong>Rodzaj usługi:</strong> ${esc(data.serviceType)}</li>
          ${data.preferredDate ? `<li><strong>Preferowany termin:</strong> ${esc(data.preferredDate.replace("T", " "))}</li>` : ""}
        </ul>
      ` : ""}

      <h3>${isReservation ? "Opis projektu:" : "Wiadomość:"}</h3>
      <p style="white-space: pre-wrap;">${esc(data.projectDescription)}</p>

      <hr style="margin: 20px 0;" />

      <p style="color: #666; font-size: 12px;">
        <strong>Zgoda marketingowa:</strong> ${data.marketingConsent ? "TAK" : "NIE"}
      </p>
    `;

    const studio = await resend.emails.send({
      from: "PhietRec Studio <info@phietrec.nl>",
      to: ["info@phietrec.nl"],
      subject,
      html: emailContent,
      replyTo: data.email,
    });
    if (studio.error) throw new Error(`studio: ${studio.error.message}`);

    const confirmation = await resend.emails.send({
      from: "PhietRec Studio <info@phietrec.nl>",
      to: [data.email],
      subject: isReservation
        ? "Potwierdzenie rezerwacji - PhietRec Studio"
        : "Potwierdzenie kontaktu - PhietRec Studio",
      html: `
        <h2>Dziękujemy za kontakt!</h2>
        <p>Cześć ${esc(data.firstName)},</p>
        <p>${isReservation
          ? "Otrzymaliśmy Twoją rezerwację i skontaktujemy się z Tobą w ciągu 24 godzin, aby potwierdzić termin."
          : "Otrzymaliśmy Twoją wiadomość i odpowiemy najszybciej jak to możliwe, zwykle w ciągu 24 godzin."
        }</p>

        <h3>Twoje dane:</h3>
        <ul>
          <li><strong>Email:</strong> ${esc(data.email)}</li>
          <li><strong>Telefon:</strong> ${esc(data.phone)}</li>
        </ul>

        <p>Pozdrawiamy,<br><strong>Zespół PhietRec Studio</strong></p>

        <hr style="margin: 20px 0;" />
        <p style="color: #666; font-size: 12px;">
          PhietRec Recording Studio<br>
          Rotterdam, Holandia<br>
          Email: info@phietrec.nl<br>
          Tel: +31 6 83847991
        </p>
      `,
    });
    if (confirmation.error) throw new Error(`confirmation: ${confirmation.error.message}`);
  } catch (error) {
    emailError = error instanceof Error ? error.message : String(error);
    console.error("Contact email failed for submission", row.id, emailError);
  }

  const { error: updateError } = await supabase
    .from("contact_submissions")
    .update({
      email_status: emailError ? "failed" : "sent",
      email_error: emailError ? emailError.slice(0, 500) : null,
    })
    .eq("id", row.id);
  if (updateError) console.error("Failed to update email status:", updateError.message);

  return json({ success: true, submissionId: row.id, emailSent: !emailError });
});
