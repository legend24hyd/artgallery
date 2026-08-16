type EmailPayload = {
  to: string;
  subject: string;
  text: string;
};

export async function sendEmail(payload: EmailPayload) {
  const provider = process.env.EMAIL_PROVIDER ?? "console";
  if (provider === "console") {
    console.info("[email:console]", payload);
    return { delivered: false, queued: true, provider };
  }
  return { delivered: false, queued: false, provider, reason: "Email provider not configured" };
}

export async function notifyNewEnquiry(input: { email: string; paintingTitle: string }) {
  const admin = process.env.EMAIL_FROM;
  if (!admin) return;
  await sendEmail({
    to: admin,
    subject: `New enquiry: ${input.paintingTitle}`,
    text: `A new enquiry was received for ${input.paintingTitle} from ${input.email}.`,
  });
}

export async function notifyOrderPlaced(input: { email: string; orderId: string; total: string }) {
  await sendEmail({
    to: input.email,
    subject: `Order confirmed (${input.orderId})`,
    text: `Thank you for your order. Total ${input.total}. We will be in touch with shipping details.`,
  });
}
