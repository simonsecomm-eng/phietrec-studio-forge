import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface OrderRequest {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  shippingAddress?: string;
  notes?: string;
}

const logStep = (step: string, details?: unknown) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : "";
  console.log(`[CREATE-CD-ORDER-CHECKOUT] ${step}${detailsStr}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) throw new Error("STRIPE_SECRET_KEY is not set");

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !supabaseServiceKey) throw new Error("Supabase config missing");

    const supabaseClient = createClient(supabaseUrl, supabaseServiceKey);

    const body: OrderRequest = await req.json();
    const {
      productId,
      productName,
      quantity,
      unitPrice,
      total,
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      notes,
    } = body;

    if (!productId || !productName) throw new Error("Missing product");
    if (!Number.isFinite(quantity) || quantity < 1 || quantity > 100000) {
      throw new Error("Invalid quantity");
    }
    if (!Number.isFinite(total) || total < 5 || total > 100000) {
      throw new Error("Invalid total amount");
    }
    if (!customerName || !customerEmail) throw new Error("Missing customer data");

    const { data: order, error: orderError } = await supabaseClient
      .from("cd_orders")
      .insert({
        product_id: productId,
        product_name: productName,
        quantity,
        unit_price: unitPrice,
        total_amount: total,
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone || null,
        shipping_address: shippingAddress || null,
        notes: notes || null,
        status: "pending",
      })
      .select()
      .single();

    if (orderError) {
      logStep("Error creating order", orderError);
      throw new Error("Failed to create order");
    }

    const stripe = new Stripe(stripeKey, { apiVersion: "2025-08-27.basil" });
    const origin = req.headers.get("origin") || "https://phietrec.nl";

    const session = await stripe.checkout.sessions.create({
      customer_email: customerEmail,
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: `${productName} — ${quantity} szt.`,
              description: `Produkcja płyt CD / opakowań • ${unitPrice.toFixed(2)} € za sztukę`,
            },
            unit_amount: Math.round(total * 100),
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${origin}/produkcja-cd/sukces?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/produkcja-cd?canceled=true`,
      metadata: {
        cd_order_id: order.id,
      },
    });

    await supabaseClient
      .from("cd_orders")
      .update({ stripe_session_id: session.id })
      .eq("id", order.id);

    logStep("Checkout session created", { sessionId: session.id });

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
