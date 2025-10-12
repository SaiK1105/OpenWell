// supabase/functions/login-with-userid/index.ts
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { corsHeaders } from "../_shared/cors.ts";
serve(async (req)=>{
  if (req.method === "OPTIONS") {
      return new Response("ok", { headers: corsHeaders });
  }
  try {
    const { userId, password } = await req.json();
    if (!userId || !password) throw new Error("User ID and password are required");
    const supabaseAdmin = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '');
    // 1. Look up the phone number associated with the user ID
    // We are selecting the 'email' column because that's where the phone number is stored.
    const { data: profile, error: profileError } = await supabaseAdmin.from('profiles').select('email').eq('user_id_text', userId).single();
    if (profileError || !profile) {
      throw new Error("Invalid User ID");
    }
    // 2. Sign in using the PHONE number and password
    const supabaseClient = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_ANON_KEY') ?? '');
    const { data, error: signInError } = await supabaseClient.auth.signInWithPassword({
      phone: profile.email,
      password
    });
    if (signInError) throw signInError;
    return new Response(JSON.stringify(data), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      status: 200
    });
  } catch (error) {
    return new Response(JSON.stringify({
      error: error.message
    }), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      status: 400
    });
  }
});
