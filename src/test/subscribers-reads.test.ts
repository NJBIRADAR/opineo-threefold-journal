import { describe, expect, it } from "vitest";
import { signupSchema } from "@/lib/newsletter";
import { articleOpeningSchema } from "@/lib/article-reads.functions";

const valid = { fullName: "Asha Rao", mobileNumber: "+91 98765 43210", email: " ASHA@Example.com ", interests: [], consent: true };
describe("subscriber validation", () => {
  it("requires all three details and normalises email and mobile", () => {
    expect(signupSchema.parse(valid)).toMatchObject({ mobileNumber: "+919876543210", email: "asha@example.com" });
    expect(signupSchema.safeParse({ ...valid, fullName: "" }).success).toBe(false);
    expect(signupSchema.safeParse({ ...valid, email: "" }).success).toBe(false);
  });
  it("requires a country code on mobile numbers", () => {
    expect(signupSchema.safeParse({ ...valid, mobileNumber: "9876543210" }).success).toBe(false);
  });
});
describe("article read openings", () => {
  it("accepts only safe article slugs and unique opening tokens", () => {
    expect(articleOpeningSchema.safeParse({ slug: "constituency-files-aland", openingId: crypto.randomUUID() }).success).toBe(true);
    expect(articleOpeningSchema.safeParse({ slug: "../bad", openingId: "same" }).success).toBe(false);
  });
});
