-- Thamizhaga Vettri Kazhagam (TVK) Database Schema
-- Run these queries in your Supabase SQL Editor to initialize tables and configure access policies.

-- 1. PETITIONS TABLE
CREATE TABLE IF NOT EXISTS public.petitions (
  id VARCHAR(255) PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  full_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  email TEXT,
  locality TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  file_names TEXT[] DEFAULT '{}'::TEXT[],
  status TEXT DEFAULT 'Received' CHECK (status IN ('Received', 'Indexed', 'Under Investigation', 'Resolution Scheduled'))
);

-- 2. MEMBERSHIPS TABLE
CREATE TABLE IF NOT EXISTS public.memberships (
  id VARCHAR(255) PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  full_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  email TEXT NOT NULL,
  district TEXT NOT NULL,
  taluk TEXT NOT NULL,
  ward_number TEXT NOT NULL,
  voter_id TEXT NOT NULL,
  qualification TEXT NOT NULL,
  reason TEXT NOT NULL,
  status TEXT DEFAULT 'Pending Verification' CHECK (status IN ('Pending Verification', 'Approved', 'ID Issued'))
);

-- 3. MESSAGES TABLE
CREATE TABLE IF NOT EXISTS public.messages (
  id VARCHAR(255) PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  full_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  email TEXT,
  message TEXT NOT NULL
);

-- ── SECURITY & POLICIES (Row Level Security - RLS) ──

-- Enable RLS for all tables
ALTER TABLE public.petitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Anonymous users (public visitors submitting forms) policy:
-- Allows anyone to submit (insert) new records, but not read them.
CREATE POLICY "Allow public submissions" ON public.petitions
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public enrollments" ON public.memberships
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public enquiries" ON public.messages
  FOR INSERT WITH CHECK (true);

-- Admin operations policies:
-- Allows full access (read, write, delete, update) to records.
-- Note: Replace 'true' with 'auth.role() = ''authenticated''' to enforce standard Supabase Auth if needed.
CREATE POLICY "Allow admin access to petitions" ON public.petitions
  FOR ALL TO public USING (true) WITH CHECK (true);

CREATE POLICY "Allow admin access to memberships" ON public.memberships
  FOR ALL TO public USING (true) WITH CHECK (true);

CREATE POLICY "Allow admin access to messages" ON public.messages
  FOR ALL TO public USING (true) WITH CHECK (true);
