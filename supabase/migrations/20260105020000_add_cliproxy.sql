-- Add CLI Proxy API Key column to profiles table
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS cliproxy_api_key TEXT;
