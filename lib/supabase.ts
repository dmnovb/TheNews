import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_KEY ?? process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

function isValidSupabaseUrl(value: string | undefined) {
  return Boolean(value && /^https?:\/\//.test(value) && !value.includes("your_supabase_project_url"));
}

function isValidAnonKey(value: string | undefined) {
  return Boolean(
    value &&
      !value.includes("your_supabase_anon_key") &&
      !value.includes("your_supabase_publishable_or_anon_key"),
  );
}

export const hasSupabaseConfig = isValidSupabaseUrl(supabaseUrl) && isValidAnonKey(supabaseKey);

export const supabase = createClient(
  hasSupabaseConfig ? supabaseUrl! : "https://example.supabase.co",
  hasSupabaseConfig ? supabaseKey! : "missing-anon-key",
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  },
);
