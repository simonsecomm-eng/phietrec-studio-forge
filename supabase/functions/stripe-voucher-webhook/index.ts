import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";
import { Resend } from "https://esm.sh/resend@2.0.0";

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[STRIPE-VOUCHER-WEBHOOK] ${step}${detailsStr}`);
};

// Generate unique voucher code
function generateVoucherCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'PHIET-';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

serve(async (req) => {
  try {
    logStep("Webhook received");

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    
    if (!stripeKey) throw new Error("STRIPE_SECRET_KEY is not set");
    if (!resendApiKey) throw new Error("RESEND_API_KEY is not set");

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !supabaseServiceKey) throw new Error("Supabase config missing");

    const supabaseClient = createClient(supabaseUrl, supabaseServiceKey);
    const resend = new Resend(resendApiKey);

    const stripe = new Stripe(stripeKey, { apiVersion: "2025-08-27.basil" });
    const body = await req.text();
    const signature = req.headers.get("stripe-signature");

    let event: Stripe.Event;

    if (webhookSecret && signature) {
      try {
        event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
      } catch (err) {
        logStep("Webhook signature verification failed", { error: err });
        return new Response(JSON.stringify({ error: "Invalid signature" }), { status: 400 });
      }
    } else {
      // For testing without webhook secret
      event = JSON.parse(body);
      logStep("Processing event without signature verification (testing mode)");
    }

    logStep("Event received", { type: event.type });

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const cdOrderId = session.metadata?.cd_order_id;

      if (cdOrderId) {
        logStep("Processing CD order payment", { cdOrderId, sessionId: session.id });

        const { data: order, error: orderError } = await supabaseClient
          .from("cd_orders")
          .update({ status: "paid" })
          .eq("id", cdOrderId)
          .select()
          .single();

        if (orderError) {
          logStep("Error updating cd order", orderError);
          throw orderError;
        }

        const orderHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #1a1a1a; color: #fff; padding: 40px;">
            <h1 style="color: #f97316; margin: 0 0 20px 0;">Phietrec Studio</h1>
            <h2 style="color: #fff;">Zamówienie przyjęte</h2>
            <div style="background: #2a2a2a; border-radius: 8px; padding: 20px; margin: 20px 0;">
              <p style="margin: 0 0 8px 0;"><strong>Produkt:</strong> ${order.product_name}</p>
              <p style="margin: 0 0 8px 0;"><strong>Nakład:</strong> ${order.quantity} szt.</p>
              <p style="margin: 0 0 8px 0;"><strong>Cena za szt.:</strong> ${order.unit_price} €</p>
              <p style="margin: 0;"><strong>Razem:</strong> ${order.total_amount} €</p>
            </div>
            <p style="color: #ccc;">Odezwę się w ciągu 24 godzin, żeby potwierdzić pliki graficzne, termin i adres wysyłki.</p>
            <p style="color: #888; font-size: 12px;">Phietrec Studio | <a href="mailto:info@phietrec.nl" style="color: #f97316;">info@phietrec.nl</a></p>
          </div>`;

        await resend.emails.send({
          from: "Phietrec Studio <info@phietrec.nl>",
          to: [order.customer_email],
          subject: `Potwierdzenie zamówienia - ${order.product_name}`,
          html: orderHtml,
        });

        await resend.emails.send({
          from: "Phietrec Studio <info@phietrec.nl>",
          to: ["info@phietrec.nl"],
          subject: `NOWE ZAMÓWIENIE CD: ${order.product_name} (${order.quantity} szt.)`,
          html: `${orderHtml}<div style="font-family: Arial; padding: 20px;">
            <p><strong>Klient:</strong> ${order.customer_name} (${order.customer_email}, ${order.customer_phone ?? "-"})</p>
            <p><strong>Adres:</strong> ${order.shipping_address ?? "-"}</p>
            <p><strong>Uwagi:</strong> ${order.notes ?? "-"}</p>
          </div>`,
        });

        logStep("CD order emails sent", { cdOrderId });
        return new Response(JSON.stringify({ received: true }), { status: 200 });
      }

      const voucherId = session.metadata?.voucher_id;

      if (!voucherId) {
        logStep("No voucher_id in metadata, skipping");
        return new Response(JSON.stringify({ received: true }), { status: 200 });
      }


      logStep("Processing voucher payment", { voucherId, sessionId: session.id });

      // Generate unique code
      let code = generateVoucherCode();
      let attempts = 0;
      while (attempts < 5) {
        const { data: existing } = await supabaseClient
          .from("vouchers")
          .select("id")
          .eq("code", code)
          .single();
        
        if (!existing) break;
        code = generateVoucherCode();
        attempts++;
      }

      // Update voucher status
      const { data: voucher, error: updateError } = await supabaseClient
        .from("vouchers")
        .update({
          status: "paid",
          code: code,
        })
        .eq("id", voucherId)
        .select()
        .single();

      if (updateError) {
        logStep("Error updating voucher", updateError);
        throw updateError;
      }

      logStep("Voucher updated", { code, voucherId });

      // Format expiry date
      const expiryDate = new Date(voucher.expires_at).toLocaleDateString('pl-PL', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      // Send email to purchaser
      const purchaserEmailResult = await resend.emails.send({
        from: "Phietrec Studio <info@phietrec.nl>",
        to: [voucher.purchaser_email],
        subject: `Twój voucher podarunkowy Phietrec Studio - ${voucher.amount}€`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #1a1a1a; color: #fff; padding: 40px;">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #f97316; margin: 0;">Phietrec Studio</h1>
              <p style="color: #888; margin-top: 5px;">Profesjonalne Studio Nagrań</p>
            </div>
            
            <h2 style="color: #fff; text-align: center;">Dziękujemy za zakup vouchera!</h2>
            
            <div style="background: linear-gradient(135deg, #f97316 0%, #ea580c 100%); border-radius: 16px; padding: 30px; margin: 30px 0; text-align: center;">
              <p style="color: rgba(255,255,255,0.9); margin: 0 0 10px 0; font-size: 14px;">KOD VOUCHERA</p>
              <p style="font-size: 32px; font-weight: bold; letter-spacing: 3px; margin: 0; color: #fff;">${code}</p>
              <p style="color: rgba(255,255,255,0.9); margin: 15px 0 0 0; font-size: 24px;">${voucher.amount}€</p>
            </div>
            
            <div style="background: #2a2a2a; border-radius: 8px; padding: 20px; margin: 20px 0;">
              <p style="margin: 0 0 10px 0;"><strong>Dla:</strong> ${voucher.recipient_name}</p>
              ${voucher.message ? `<p style="margin: 0 0 10px 0;"><strong>Wiadomość:</strong> ${voucher.message}</p>` : ''}
              <p style="margin: 0; color: #888;"><strong>Ważny do:</strong> ${expiryDate}</p>
            </div>
            
            <p style="color: #888; font-size: 14px; text-align: center;">
              Aby wykorzystać voucher, skontaktuj się z nami podając kod przy rezerwacji sesji.
            </p>
            
            <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #333;">
              <p style="color: #888; font-size: 12px; margin: 0;">
                Phietrec Studio | Rotterdam, Holandia<br>
                <a href="mailto:info@phietrec.nl" style="color: #f97316;">info@phietrec.nl</a>
              </p>
            </div>
          </div>
        `,
      });

      logStep("Purchaser email sent", { emailId: purchaserEmailResult.data?.id });

      // Send email to recipient if email provided
      if (voucher.recipient_email) {
        const recipientEmailResult = await resend.emails.send({
          from: "Phietrec Studio <info@phietrec.nl>",
          to: [voucher.recipient_email],
          subject: `Otrzymałeś voucher podarunkowy do Phietrec Studio! 🎁`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #1a1a1a; color: #fff; padding: 40px;">
              <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #f97316; margin: 0;">Phietrec Studio</h1>
                <p style="color: #888; margin-top: 5px;">Profesjonalne Studio Nagrań</p>
              </div>
              
              <h2 style="color: #fff; text-align: center;">🎁 Masz prezent!</h2>
              <p style="text-align: center; color: #ccc;">${voucher.purchaser_name} podarował Ci voucher do studia nagrań!</p>
              
              <div style="background: linear-gradient(135deg, #f97316 0%, #ea580c 100%); border-radius: 16px; padding: 30px; margin: 30px 0; text-align: center;">
                <p style="color: rgba(255,255,255,0.9); margin: 0 0 10px 0; font-size: 14px;">KOD VOUCHERA</p>
                <p style="font-size: 32px; font-weight: bold; letter-spacing: 3px; margin: 0; color: #fff;">${code}</p>
                <p style="color: rgba(255,255,255,0.9); margin: 15px 0 0 0; font-size: 24px;">${voucher.amount}€</p>
              </div>
              
              ${voucher.message ? `
              <div style="background: #2a2a2a; border-radius: 8px; padding: 20px; margin: 20px 0; text-align: center;">
                <p style="color: #888; margin: 0 0 5px 0; font-size: 12px;">WIADOMOŚĆ OD ${voucher.purchaser_name.toUpperCase()}</p>
                <p style="margin: 0; font-style: italic; color: #fff;">"${voucher.message}"</p>
              </div>
              ` : ''}
              
              <div style="background: #2a2a2a; border-radius: 8px; padding: 20px; margin: 20px 0;">
                <p style="margin: 0; color: #888;"><strong>Ważny do:</strong> ${expiryDate}</p>
              </div>
              
              <p style="color: #888; font-size: 14px; text-align: center;">
                Aby wykorzystać voucher, skontaktuj się z nami podając kod przy rezerwacji sesji.
              </p>
              
              <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #333;">
                <p style="color: #888; font-size: 12px; margin: 0;">
                  Phietrec Studio | Rotterdam, Holandia<br>
                  <a href="mailto:info@phietrec.nl" style="color: #f97316;">info@phietrec.nl</a>
                </p>
              </div>
            </div>
          `,
        });

        logStep("Recipient email sent", { emailId: recipientEmailResult.data?.id });
      }
    }

    return new Response(JSON.stringify({ received: true }), { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), { status: 500 });
  }
});
