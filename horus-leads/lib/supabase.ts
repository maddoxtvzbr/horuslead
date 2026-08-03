import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

if (!supabaseUrl || !supabaseAnonKey) {
  // Em desenvolvimento inicial (Etapa 1), as variáveis podem não existir ainda.
  // O app não deve quebrar por isso — apenas os recursos que dependem do Supabase
  // ficarão indisponíveis até a configuração ser feita em .env.local.
  // eslint-disable-next-line no-console
  console.warn(
    "[Horus Leads] Variáveis do Supabase não configuradas. Defina NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY em .env.local"
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
