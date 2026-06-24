"use server";

import { createClient } from "@supabase/supabase-js";

export async function submitContact(formData: FormData) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !message) {
    return { success: false, error: "All fields are required." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }

  const { error } = await supabase
    .from("contact_messages")
    .insert([{ name, email, message, created_at: new Date().toISOString() }]);

  if (error) {
    console.error("Supabase error:", error);
    return { success: false, error: "Failed to send message. Please try again." };
  }

  return { success: true };
}
