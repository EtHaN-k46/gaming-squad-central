-- P1 foundation: vetting, divisions registry, org settings, tighter RLS (M1)
-- Apply on top of existing schema. Does not replace M0 baseline squash (TASK-001).

DO $$ BEGIN
  CREATE TYPE public.vetting_status AS ENUM ('pending', 'approved', 'rejected');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS vetting_status public.vetting_status NOT NULL DEFAULT 'pending',
  ADD COLUMN IF NOT EXISTS vetted_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS vetted_by UUID REFERENCES auth.users(id);

CREATE TABLE IF NOT EXISTS public.divisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  color_hex TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  default_roster_size INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.divisions (slug, display_name, color_hex, default_roster_size)
VALUES
  ('valorant', 'Valorant', '#DC2626', 5),
  ('apex-legends', 'Apex Legends', '#F97316', 3)
ON CONFLICT (slug) DO UPDATE SET
  display_name = EXCLUDED.display_name,
  color_hex = EXCLUDED.color_hex,
  default_roster_size = EXCLUDED.default_roster_size,
  is_active = true;

CREATE TABLE IF NOT EXISTS public.org_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  timezone TEXT NOT NULL DEFAULT 'Africa/Johannesburg',
  check_in_open_minutes INTEGER NOT NULL DEFAULT 5,
  check_in_close_at_start BOOLEAN NOT NULL DEFAULT true,
  late_mark_start_minutes INTEGER NOT NULL DEFAULT 240,
  late_mark_end_minutes INTEGER NOT NULL DEFAULT 10,
  mia_default_at_event_end BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.org_settings (timezone)
SELECT 'Africa/Johannesburg'
WHERE NOT EXISTS (SELECT 1 FROM public.org_settings);

-- Seed default user role + pending vetting on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, username, first_name, last_name, vetting_status)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'username',
    NEW.raw_user_meta_data->>'first_name',
    NEW.raw_user_meta_data->>'last_name',
    'pending'
  )
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.user_roles (user_id, role)
  SELECT NEW.id, 'user'
  WHERE NOT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = NEW.id
  );

  RETURN NEW;
END;
$$;

-- Divisions + org_settings readable by authenticated users
ALTER TABLE public.divisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.org_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Divisions viewable by authenticated" ON public.divisions;
CREATE POLICY "Divisions viewable by authenticated"
  ON public.divisions FOR SELECT
  USING (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "Org settings viewable by authenticated" ON public.org_settings;
CREATE POLICY "Org settings viewable by authenticated"
  ON public.org_settings FOR SELECT
  USING (auth.uid() IS NOT NULL);

-- Admins can update vetting status
DROP POLICY IF EXISTS "Admins can update vetting status" ON public.profiles;

-- Profiles: authenticated read only (vetting fields not public)
DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON public.profiles;
CREATE POLICY "Profiles viewable by authenticated"
  ON public.profiles FOR SELECT
  USING (auth.uid() IS NOT NULL);

-- Vetted-user helper for RLS
CREATE OR REPLACE FUNCTION public.is_vetted_user()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND vetting_status = 'approved'
  );
$$;

-- Prevent non-admins from changing vetting fields on their own profile
CREATE OR REPLACE FUNCTION public.prevent_profile_vetting_self_change()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid() AND role = 'admin'
  ) THEN
    NEW.vetting_status := OLD.vetting_status;
    NEW.vetted_at := OLD.vetted_at;
    NEW.vetted_by := OLD.vetted_by;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS enforce_profile_vetting_update ON public.profiles;
CREATE TRIGGER enforce_profile_vetting_update
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_profile_vetting_self_change();

-- Admins may update any profile (including vetting)
DROP POLICY IF EXISTS "Admins can update any profile" ON public.profiles;
CREATE POLICY "Admins can update any profile"
  ON public.profiles FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- Ops data: vetted users only (REQ-013, Grok REVIEW-GROK-P1)
-- Drop legacy permissive SELECT policies (OR-combined with new policy if left in place)
DROP POLICY IF EXISTS "Anyone can view events" ON public.events;
DROP POLICY IF EXISTS "Everyone can view events" ON public.events;
DROP POLICY IF EXISTS "Events are viewable by everyone" ON public.events;
DROP POLICY IF EXISTS "Events viewable by authenticated" ON public.events;
CREATE POLICY "Events viewable by vetted users"
  ON public.events FOR SELECT
  USING (auth.uid() IS NOT NULL AND public.is_vetted_user());

DROP POLICY IF EXISTS "Anyone can view team members" ON public.team_members;
DROP POLICY IF EXISTS "Everyone can view team members" ON public.team_members;
DROP POLICY IF EXISTS "Team members are viewable by everyone" ON public.team_members;
DROP POLICY IF EXISTS "Team members viewable by authenticated" ON public.team_members;
CREATE POLICY "Team members viewable by vetted users"
  ON public.team_members FOR SELECT
  USING (auth.uid() IS NOT NULL AND public.is_vetted_user());

-- Backfill: existing admins, division heads, and rostered players (Fable REVIEW-FABLE-P1)
UPDATE public.profiles p
SET
  vetting_status = 'approved',
  vetted_at = COALESCE(p.vetted_at, now())
WHERE p.vetting_status = 'pending'
  AND (
    EXISTS (
      SELECT 1 FROM public.user_roles ur
      WHERE ur.user_id = p.id AND ur.role IN ('admin', 'division_head')
    )
    OR EXISTS (
      SELECT 1 FROM public.team_members tm
      WHERE tm.username IS NOT NULL
        AND p.username IS NOT NULL
        AND lower(trim(tm.username)) = lower(trim(p.username))
    )
  );
