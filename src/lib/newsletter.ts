import { z } from "zod";

export const subscriberDetailsSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100, "Name must be 100 characters or fewer.")
    .regex(/^[\p{L}\p{M}][\p{L}\p{M}\s.'’\-]*$/u, "Please enter a valid name."),
  mobileNumber: z.string().trim().transform((value) => value.replace(/[\s()\-]/g, ""))
    .pipe(z.string().regex(/^\+[1-9]\d{7,14}$/, "Enter a valid mobile number with country code, such as +91 9876543210.")),
  email: z.string().trim().toLowerCase().email("Please enter a valid email address.").max(254),
});

export const signupSchema = subscriberDetailsSchema.extend({
  interests: z.array(z.enum(["institutional", "political", "electoral"])).max(3),
  consent: z.literal(true, { message: "Please confirm you agree to receive emails from OPINEO INDIA." }),
});

export type SignupInput = z.input<typeof signupSchema>;
