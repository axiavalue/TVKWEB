import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string) || 
                    (import.meta.env.APP_URL as string) || 
                    '';
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string) || 
                        (import.meta.env.GEMINI_API_KEY as string) || 
                        '';

export const isSupabaseConfigured = supabaseUrl !== '' && supabaseAnonKey !== '';

export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : (null as any);

