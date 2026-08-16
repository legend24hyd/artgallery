export interface PaymentIntent {
  provider: string;
  reference: string;
  status: "requires_payment" | "succeeded" | "failed";
  clientSecret?: string;
}

export interface CreatePaymentInput {
  orderId: string;
  amount: number;
  currency: string;
  customerEmail: string;
}

export interface PaymentProvider {
  name: string;
  createPayment(input: CreatePaymentInput): Promise<PaymentIntent>;
}

export class MockPaymentProvider implements PaymentProvider {
  name = "mock";

  async createPayment(input: CreatePaymentInput): Promise<PaymentIntent> {
    return {
      provider: this.name,
      reference: `mock_${input.orderId}`,
      status: "succeeded",
    };
  }
}

export class UnconfiguredStripeProvider implements PaymentProvider {
  name = "stripe";

  async createPayment(): Promise<PaymentIntent> {
    throw new Error(
      "Stripe is not configured. Set PAYMENT_PROVIDER=mock for development or add Stripe keys.",
    );
  }
}

export class UnconfiguredRazorpayProvider implements PaymentProvider {
  name = "razorpay";

  async createPayment(): Promise<PaymentIntent> {
    throw new Error(
      "Razorpay is not configured. Set PAYMENT_PROVIDER=mock for development or add Razorpay keys.",
    );
  }
}

export function getPaymentProvider(): PaymentProvider {
  const provider = process.env.PAYMENT_PROVIDER ?? "mock";
  if (provider === "stripe") return new UnconfiguredStripeProvider();
  if (provider === "razorpay") return new UnconfiguredRazorpayProvider();
  return new MockPaymentProvider();
}
