import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { student } from "@/data/student";

const contactMessageSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(1).max(5000),
  website: z.string().max(250).optional().default(""),
});

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((input) => contactMessageSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true, emailSent: true };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: submission, error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ name: data.name, email: data.email, message: data.message })
      .select("id")
      .single();

    if (error || !submission) {
      console.error("[contact] Unable to save a portfolio message.");
      return { ok: false, emailSent: false };
    }

    const notification = await notifyOwner(
      {
        subject: `New message from ${student.fullName}’s portfolio`,
        text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `portfolio-contact-${submission.id}`,
      },
    );

    return { ok: true, emailSent: notification.sent };
  });