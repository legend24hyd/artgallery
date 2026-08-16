import { enquirySchema } from "@/lib/validations";
import { describe, expect, it } from "vitest";

describe("enquiry submission validation", () => {
  it("requires a painting and a substantial message", () => {
    const result = enquirySchema.safeParse({
      paintingId: "not-a-uuid",
      customerName: "A",
      email: "bad",
      message: "hi",
    });
    expect(result.success).toBe(false);
  });

  it("accepts a complete enquiry payload", () => {
    const result = enquirySchema.safeParse({
      paintingId: "11111111-1111-4111-8111-111111111111",
      customerName: "Ananya Rao",
      email: "ananya@example.com",
      phone: "+91 90000 00000",
      message: "I am interested in purchasing this painting. Please contact me with more details.",
    });
    expect(result.success).toBe(true);
  });
});
