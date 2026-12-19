// Deploy with Supabase CLI. The service-role key is available only in Edge Function secrets.
// This endpoint verifies username/password through Supabase Auth without exposing the
// service-role key to the browser. It returns the email only after successful password check.
// For production, prefer a custom auth flow or a server-side username mapping with rate limits.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const { username, password } = await req.json().catch(() => ({}));
  if (!username || !password || typeof username !== "string" || typeof password !== "string") {
    return Response.json({ error: "Username and password required" }, { status: 400 });
  }
  const url = Deno.env.get("SUPABASE_URL")!;
  const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const admin = createClient(url, service);
  const { data: profile, error: lookupError } = await admin
    .from("profiles").select("id").ilike("username", username.trim()).maybeSingle();
  if (lookupError || !profile) return Response.json({ error: "Invalid credentials" }, { status: 401 });

  const { data: userData, error: userError } = await admin.auth.admin.getUserById(profile.id);
  const email = userData?.user?.email;
  if (userError || !email) return Response.json({ error: "Invalid credentials" }, { status: 401 });

  const verifier = createClient(url, anon);
  const { error: authError } = await verifier.auth.signInWithPassword({ email, password });
  if (authError) return Response.json({ error: "Invalid credentials" }, { status: 401 });
  return Response.json({ email });
});
