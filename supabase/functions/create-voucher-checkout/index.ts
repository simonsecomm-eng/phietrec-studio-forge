import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface VoucherRequest {
  amount: number;
  purchaserName: string;
  purchaserEmail: string;
  recipientName: string;
  recipientEmail?: string;
  message?: string;
}

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[CREATE-VOUCHER-CHECKOUT] ${step}${detailsStr}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    logStep("Function started");

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) throw new Error("STRIPE_SECRET_KEY is not set");

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !supabaseServiceKey) throw new Error("Supabase config missing");

    const supabaseClient = createClient(supabaseUrl, supabaseServiceKey);

    const body: VoucherRequest = await req.json();
    logStep("Request body received", body);

    const { amount, purchaserName, purchaserEmail, recipientName, recipientEmail, message } = body;

    // Validate input
    if (!amount || amount < 10 || amount > 1000) {
      throw new Error("Invalid amount. Must be between 10 and 1000 EUR");
    }
    if (!purchaserName || !purchaserEmail || !recipientName) {
      throw new Error("Missing required fields");
    }

    const stripe = new Stripe(stripeKey, { apiVersion: "2025-08-27.basil" });

    // Calculate expiry date (12 months from now)
    const expiresAt = new Date();
    expiresAt.setFullYear(expiresAt.getFullYear() + 1);

    // Create voucher in database with pending status
    const { data: voucher, error: voucherError } = await supabaseClient
      .from("vouchers")
      .insert({
        amount,
        purchaser_name: purchaserName,
        purchaser_email: purchaserEmail,
        recipient_name: recipientName,
        recipient_email: recipientEmail || null,
        message: message || null,
        status: "pending",
        expires_at: expiresAt.toISOString(),
      })
      .select()
      .single();

    if (voucherError) {
      logStep("Error creating voucher", voucherError);
      throw new Error("Failed to create voucher");
    }

    logStep("Voucher created", { voucherId: voucher.id });

    // Create Stripe checkout session
    const origin = req.headers.get("origin") || "https://phietrec.nl";
    
    const session = await stripe.checkout.sessions.create({
      customer_email: purchaserEmail,
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: `Voucher Podarunkowy Phietrec Studio - ${amount}€`,
              description: `Voucher dla: ${recipientName}`,
            },
            unit_amount: Math.round(amount * 100),
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${origin}/voucher/sukces?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/voucher?canceled=true`,
      metadata: {
        voucher_id: voucher.id,
      },
    });

    // Update voucher with stripe session id
    await supabaseClient
      .from("vouchers")
      .update({ stripe_session_id: session.id })
      .eq("id", voucher.id);

    logStep("Checkout session created", { sessionId: session.id, url: session.url });

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
