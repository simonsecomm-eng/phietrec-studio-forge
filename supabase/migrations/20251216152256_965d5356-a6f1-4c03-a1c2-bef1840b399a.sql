-- Create vouchers table for gift vouchers
CREATE TABLE public.vouchers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  code TEXT UNIQUE,
  amount NUMERIC NOT NULL,
  purchaser_name TEXT NOT NULL,
  purchaser_email TEXT NOT NULL,
  recipient_name TEXT NOT NULL,
  recipient_email TEXT,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  stripe_session_id TEXT,
  expires_at TIMESTAMP WITH TIME ZONE,
  redeemed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.vouchers ENABLE ROW LEVEL SECURITY;

-- Allow admins to manage vouchers
CREATE POLICY "Admins can manage vouchers"
ON public.vouchers
FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Allow public to insert pending vouchers (for checkout)
CREATE POLICY "Anyone can create pending vouchers"
ON public.vouchers
FOR INSERT
WITH CHECK (status = 'pending');

-- Create trigger for updated_at
CREATE TRIGGER update_vouchers_updated_at
BEFORE UPDATE ON public.vouchers
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at();

-- Add index for code lookups
CREATE INDEX idx_vouchers_code ON public.vouchers(code);
CREATE INDEX idx_vouchers_status ON public.vouchers(status);
CREATE INDEX idx_vouchers_stripe_session ON public.vouchers(stripe_session_id);