// supabase/functions/create-custom-user/index.ts
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { corsHeaders } from "../_shared/cors.ts";
// (The generatePassword function remains the same)
function generatePassword() {
  const length = 10;
  const charset = "abcdefghijklmnopqrstuvwxyz0123456789"; // Removed special chars for SMS
  let retVal = "";
  for(let i = 0, n = charset.length; i < length; ++i){
    retVal += charset.charAt(Math.floor(Math.random() * n));
  }
  return retVal;
}
serve(async (req)=>{
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  try {
    const { phone } = await req.json();
    if (!phone) throw new Error("A valid phone number is required.");
    const supabaseAdmin = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '');
    const password = generatePassword();
    const { data: lastProfile } = await supabaseAdmin.from('profiles').select('user_id_text').order('user_id_text', {
      ascending: false
    }).limit(1).single();
    const newUserIdText = lastProfile ? (parseInt(lastProfile.user_id_text) + 1).toString() : '1001';
    // Create the user with a phone number instead of an email
    const { data: { user }, error: authError } = await supabaseAdmin.auth.admin.createUser({
      phone: phone,
      password: password,
      phone_confirm: true
    });
    if (authError) throw authError;
    if (!user) throw new Error("User creation failed");
    // We store the phone number in the email column for simplicity, or you can add a 'phone' column
    const { error: insertError } = await supabaseAdmin.from('profiles').insert({
      id: user.id,
      user_id_text: newUserIdText,
      email: phone
    });
    if (insertError) {
      await supabaseAdmin.auth.admin.deleteUser(user.id);
      throw insertError;
    }
    // --- Send Credentials via Twilio SMS ---
    const accountSid = Deno.env.get('TWILIO_ACCOUNT_SID');
    const authToken = Deno.env.get('TWILIO_AUTH_TOKEN');
    const fromPhoneNumber = Deno.env.get('TWILIO_PHONE_NUMBER');
    const smsBody = `Welcome to OpenWELL. Your User ID is: ${newUserIdText} and your Password is: ${password}`;
    const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`, {
      method: 'POST',
      headers: {
        'Authorization': 'Basic ' + btoa(`${accountSid}:${authToken}`),
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
      },
      body: new URLSearchParams({
        To: phone,
        From: fromPhoneNumber,
        Body: smsBody
      })
    });
    if (!response.ok) {
      console.error("Twilio SMS failed:", await response.text());
    // Even if SMS fails, the user is created. You may want to handle this more gracefully.
    }
    return new Response(JSON.stringify({
      message: `Your login credentials have been sent to ${phone}.`
    }), {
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
