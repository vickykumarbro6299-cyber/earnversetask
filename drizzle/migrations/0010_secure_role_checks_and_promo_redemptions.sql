CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT auth.uid() IS NOT NULL
    AND _user_id = auth.uid()
    AND EXISTS (
      SELECT 1
      FROM public.user_roles
      WHERE user_id = _user_id
        AND role = _role
    );
$$;
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.redeem_promo_code(p_code text, p_user_id uuid)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  promo public.promo_codes%ROWTYPE;
BEGIN
  IF p_user_id IS NULL THEN
    RAISE EXCEPTION USING ERRCODE = 'P0001', MESSAGE = 'Invalid account';
  END IF;

  SELECT * INTO promo
  FROM public.promo_codes
  WHERE code = upper(trim(p_code))
  FOR UPDATE;

  IF NOT FOUND OR NOT promo.active THEN
    RAISE EXCEPTION USING ERRCODE = 'P0001', MESSAGE = 'Invalid promo code';
  END IF;
  IF promo.expires_at IS NOT NULL AND promo.expires_at <= now() THEN
    RAISE EXCEPTION USING ERRCODE = 'P0001', MESSAGE = 'Promo code expired';
  END IF;
  IF EXISTS (
    SELECT 1 FROM public.promo_redemptions
    WHERE promo_id = promo.id AND user_id = p_user_id
  ) THEN
    RAISE EXCEPTION USING ERRCODE = 'P0001', MESSAGE = 'Promo code already used';
  END IF;
  IF promo.used_count >= promo.max_uses THEN
    RAISE EXCEPTION USING ERRCODE = 'P0001', MESSAGE = 'Promo code fully used';
  END IF;

  UPDATE public.promo_codes
  SET used_count = used_count + 1
  WHERE id = promo.id AND used_count < max_uses;
  IF NOT FOUND THEN
    RAISE EXCEPTION USING ERRCODE = 'P0001', MESSAGE = 'Promo code fully used';
  END IF;

  INSERT INTO public.promo_redemptions (promo_id, user_id, coins)
  VALUES (promo.id, p_user_id, promo.coins);

  UPDATE public.profiles
  SET coins = coins + promo.coins
  WHERE id = p_user_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION USING ERRCODE = 'P0001', MESSAGE = 'Account not found';
  END IF;

  RETURN promo.coins;
END;
$$;
REVOKE ALL ON FUNCTION public.redeem_promo_code(text, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.redeem_promo_code(text, uuid) TO service_role;