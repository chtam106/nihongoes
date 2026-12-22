/**
 * The Supabase project behind account sync (`nihongoes-backend`), from
 * `.env.local` and Vercel. Both values are public by design: they ship to every
 * browser, and row level security keeps each account to its own data. Never
 * put the service_role / secret key in an env var the site reads.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';

export const SUPABASE_PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';
