import { z } from "zod";

/** Shared validation schema — used on both client and server. */
export const quoteSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20, "Phone number is too long")
    .regex(/^[+()\-\s0-9]{7,20}$/, "Please enter a valid phone number"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(255, "Email is too long"),
  message: z
    .string()
    .trim()
    .min(5, "Please tell us a little about your project")
    .max(2000, "Message is too long"),
  // honeypot — must stay empty
  company: z.string().max(0).optional().or(z.literal("")),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
