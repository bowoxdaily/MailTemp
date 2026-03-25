-- Create company_settings table for branding customization
CREATE TABLE IF NOT EXISTS company_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  company_name VARCHAR(255) NOT NULL DEFAULT 'Admin Dashboard',
  logo_url TEXT,
  logo_filename VARCHAR(255),
  brand_color VARCHAR(7) DEFAULT '#1F2937',
  favicon_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  CONSTRAINT one_settings_per_admin UNIQUE(admin_id)
);

-- Create RLS policies
ALTER TABLE company_settings ENABLE ROW LEVEL SECURITY;

-- Allow admins to read and update only their own settings
CREATE POLICY "Admins can read their own settings"
  ON company_settings
  FOR SELECT
  USING (admin_id = auth.uid());

CREATE POLICY "Admins can update their own settings"
  ON company_settings
  FOR UPDATE
  USING (admin_id = auth.uid())
  WITH CHECK (admin_id = auth.uid());

CREATE POLICY "Admins can insert their own settings"
  ON company_settings
  FOR INSERT
  WITH CHECK (admin_id = auth.uid());

-- Create index for faster queries
CREATE INDEX idx_company_settings_admin_id ON company_settings(admin_id);

-- Create trigger for updated_at
CREATE OR REPLACE FUNCTION update_company_settings_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER company_settings_updated_at
  BEFORE UPDATE ON company_settings
  FOR EACH ROW
  EXECUTE FUNCTION update_company_settings_updated_at();
