import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
});

const env = envSchema.safeParse(process.env);

if (!env.success) {
  throw new Error(
    `Invalid environment variables: ${env.error.issues.map((e) => e.path.join(".")).join(", ")}`
  );
}

export const supabase = {
  url: env.data.NEXT_PUBLIC_SUPABASE_URL,
  anonKey: env.data.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  serviceRoleKey: env.data.SUPABASE_SERVICE_ROLE_KEY,
};