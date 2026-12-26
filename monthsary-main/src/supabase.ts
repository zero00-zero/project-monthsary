import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ykaqgttrhtoibjdlltrp.supabase.co";
const supabaseAnonKey = "sb_publishable_rX8h1-Y5WeHYfJEzjlXpfg_dWgZea6m";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
