CREATE TABLE public.cd_orders (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id TEXT NOT NULL,
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  unit_price NUMERIC NOT NULL,
  total_amount NUMERIC NOT NULL,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  shipping_address TEXT,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  stripe_session_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.cd_orders TO authenticated;
GRANT ALL ON public.cd_orders TO service_role;

ALTER TABLE public.cd_orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage cd orders" ON public.cd_orders FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER update_cd_orders_updated_at BEFORE UPDATE ON public.cd_orders FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();