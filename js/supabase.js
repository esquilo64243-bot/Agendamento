const SUPABASE_URL = "https://umfbgwjbjzeloiwxcxih.supabase.co";
const SUPABASE_KEY = "sb_publishable_qsXc-moR0UTEOn9OIt3eZA_8fFFa1Ip";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

console.log("Supabase conectado!");
console.log(supabaseClient);