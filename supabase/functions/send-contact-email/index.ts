import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@4.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactEmailRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  serviceType?: string;
  preferredDate?: string;
  projectDescription: string;
  marketingConsent: boolean;
  type: "contact" | "reservation";
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const data: ContactEmailRequest = await req.json();
    
    console.log("Received contact form submission:", {
      email: data.email,
      type: data.type,
      name: `${data.firstName} ${data.lastName}`
    });

    // Prepare email content based on type
    const isReservation = data.type === "reservation";
    const subject = isReservation 
      ? `Nowa rezerwacja - ${data.firstName} ${data.lastName}`
      : `Nowa wiadomość - ${data.firstName} ${data.lastName}`;

    const emailContent = `
      <h2>${isReservation ? 'Nowa rezerwacja studia' : 'Nowa wiadomość kontaktowa'}</h2>
      
      <h3>Dane kontaktowe:</h3>
      <ul>
        <li><strong>Imię i nazwisko:</strong> ${data.firstName} ${data.lastName}</li>
        <li><strong>Email:</strong> ${data.email}</li>
        <li><strong>Telefon:</strong> ${data.phone}</li>
      </ul>
      
      ${isReservation && data.serviceType ? `
        <h3>Szczegóły rezerwacji:</h3>
        <ul>
          <li><strong>Rodzaj usługi:</strong> ${data.serviceType}</li>
          ${data.preferredDate ? `<li><strong>Preferowany termin:</strong> ${new Date(data.preferredDate).toLocaleString('pl-PL')}</li>` : ''}
        </ul>
      ` : ''}
      
      <h3>${isReservation ? 'Opis projektu:' : 'Wiadomość:'}</h3>
      <p>${data.projectDescription}</p>
      
      <hr style="margin: 20px 0;" />
      
      <p style="color: #666; font-size: 12px;">
        <strong>Zgoda marketingowa:</strong> ${data.marketingConsent ? 'TAK' : 'NIE'}
      </p>
    `;

    // Send notification email to studio
    const studioEmailResponse = await resend.emails.send({
      from: "PhietRec Studio <info@phietrec.nl>",
      to: ["info@phietrec.nl"],
      subject: subject,
      html: emailContent,
      replyTo: data.email,
    });

    console.log("Studio notification email sent:", studioEmailResponse);

    // Send confirmation email to client
    const confirmationEmailResponse = await resend.emails.send({
      from: "PhietRec Studio <info@phietrec.nl>",
      to: [data.email],
      subject: isReservation 
        ? "Potwierdzenie rezerwacji - PhietRec Studio"
        : "Potwierdzenie kontaktu - PhietRec Studio",
      html: `
        <h2>Dziękujemy za kontakt!</h2>
        <p>Cześć ${data.firstName},</p>
        <p>${isReservation 
          ? 'Otrzymaliśmy Twoją rezerwację i skontaktujemy się z Tobą w ciągu 24 godzin, aby potwierdzić termin.'
          : 'Otrzymaliśmy Twoją wiadomość i odpowiemy najszybciej jak to możliwe, zwykle w ciągu 24 godzin.'
        }</p>
        
        <h3>Twoje dane:</h3>
        <ul>
          <li><strong>Email:</strong> ${data.email}</li>
          <li><strong>Telefon:</strong> ${data.phone}</li>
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

    console.log("Confirmation email sent to client:", confirmationEmailResponse);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Emails sent successfully",
        studioEmailId: studioEmailResponse.data?.id,
        confirmationEmailId: confirmationEmailResponse.data?.id
      }), 
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ 
        success: false,
        error: error.message 
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
