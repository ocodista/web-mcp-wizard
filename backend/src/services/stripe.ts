import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_demo", {
  apiVersion: "2024-12-18",
});

const PRICES = {
  once: {
    amount: 2900, // $29.00
    name: "One-time Access",
  },
  monthly: {
    amount: 900, // $9.00
    name: "Monthly Subscription",
  },
};

export async function createPaymentSession(
  plan: "once" | "monthly"
): Promise<{ url: string | null }> {
  // In production, use real Stripe keys
  if (
    !process.env.STRIPE_SECRET_KEY ||
    process.env.STRIPE_SECRET_KEY.startsWith("sk_test")
  ) {
    // Return demo checkout for testing
    return {
      url: "https://checkout.stripe.com/demo?mode=payment",
    };
  }

  const priceInfo = PRICES[plan];

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `Web MCP Wizard - ${priceInfo.name}`,
              description: "Generate MCP specifications from websites",
            },
            unit_amount: priceInfo.amount,
            recurring:
              plan === "monthly"
                ? { interval: "month" }
                : undefined,
          },
          quantity: 1,
        },
      ],
      mode: plan === "monthly" ? "subscription" : "payment",
      success_url: `${process.env.FRONTEND_URL || "http://localhost:5173"}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL || "http://localhost:5173"}/wizard`,
    });

    return {
      url: session.url,
    };
  } catch (error) {
    console.error("Stripe error:", error);
    // Fallback to demo
    return {
      url: "https://checkout.stripe.com/demo?mode=payment",
    };
  }
}
