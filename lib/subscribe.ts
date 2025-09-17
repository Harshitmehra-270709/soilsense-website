"use server";

import { supabase, EMAIL_TABLE } from "./supabase";
import { ActionResult, error, success } from "./utils";
import { newsletterSchema } from "./schema";

const IS_DEMO = !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const subscribe = async (email: string): Promise<ActionResult<string>> => {
  if (IS_DEMO) {
    return error("Missing required setup")
  }
  
  const parsed = newsletterSchema.safeParse({ email });

  if (!parsed.success) {
    return error(parsed.error.message);
  }

  try {
    // Check if email already exists
    const { data: existingEmail, error: checkError } = await supabase
      .from(EMAIL_TABLE)
      .select('email')
      .eq('email', parsed.data.email)
      .single();

    if (checkError && checkError.code !== 'PGRST116') {
      // PGRST116 is "not found" error, which is expected for new emails
      return error("Error checking existing subscription");
    }

    if (existingEmail) {
      return success("Email is already subscribed");
    }

    // Insert new email
    const { error: insertError } = await supabase
      .from(EMAIL_TABLE)
      .insert([{ email: parsed.data.email, subscribed_at: new Date().toISOString() }]);

    if (insertError) {
      return error("Error subscribing to email list");
    }

    return success("Thank you for subscribing!");
  } catch (err) {
    return error(err instanceof Error ? err.message : "Error subscribing to email list");
  }
};

export const getDemoState = async () => {
  return IS_DEMO;
};
