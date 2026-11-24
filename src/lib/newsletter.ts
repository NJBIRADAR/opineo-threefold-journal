import { z } from "zod";

import type { PillarKey } from "@/lib/pillars";

export const signupSchema = z.object({
  email: z.string().trim().toLowerCase().email("Please enter a valid email address.").max(254),
  interests: z.array(z.enum(["institutional", "political", "electoral"])).max(3),
  consent: z.literal(true, { message: "Please confirm you agree to receive emails from OPINEO INDIA." }),
});

export type SignupInput = { email: string; interests: PillarKey[]; consent: boolean };
