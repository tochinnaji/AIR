import { db } from "@/lib/db";
import { sealPaystackToken } from "@/lib/paystack-token";

type PaystackSubscription = {
  subscription_code?: unknown;
  email_token?: unknown;
  next_payment_date?: unknown;
  status?: unknown;
  createdAt?: unknown;
  start?: unknown;
  customer?: { id?: unknown };
  plan?: { id?: unknown; plan_code?: unknown };
};

type PaystackPaymentDetails = {
  subscription?: PaystackSubscription | null;
  customer?: { id?: unknown } | null;
};

async function paystackGet<T>(path: string): Promise<T | null> {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return null;
  try {
    const response = await fetch(`https://api.paystack.co${path}`, {
      headers: { authorization: `Bearer ${secret}` },
      cache: "no-store",
    });
    const payload = await response.json().catch(() => null);
    return response.ok && payload?.status ? payload.data as T : null;
  } catch {
    return null;
  }
}

async function resolveSubscription(details: PaystackPaymentDetails): Promise<PaystackSubscription | null> {
  const transactionSubscription = details.subscription ?? null;
  const transactionCode = typeof transactionSubscription?.subscription_code === "string" ? transactionSubscription.subscription_code : null;
  if (transactionCode) {
    const fetched = await paystackGet<PaystackSubscription>(`/subscription/${encodeURIComponent(transactionCode)}`);
    if (fetched && fetched.subscription_code === transactionCode) return { ...transactionSubscription, ...fetched };
    if (typeof transactionSubscription?.email_token === "string") return transactionSubscription;
  }

  const customerId = details.customer?.id;
  const planCode = process.env.PAYSTACK_AI_PLAN_CODE;
  if (typeof customerId !== "number" || !planCode) return transactionSubscription;
  const plan = await paystackGet<{ id?: unknown }>(`/plan/${encodeURIComponent(planCode)}`);
  if (typeof plan?.id !== "number") return transactionSubscription;
  const query = new URLSearchParams({ customer: String(customerId), plan: String(plan.id), perPage: "100" });
  const subscriptions = await paystackGet<PaystackSubscription[]>(`/subscription?${query.toString()}`);
  if (!Array.isArray(subscriptions)) return transactionSubscription;
  const matching = subscriptions
    .filter((item) => item.status === "active" && item.customer?.id === customerId && item.plan?.plan_code === planCode && typeof item.subscription_code === "string")
    .sort((a, b) => String(b.createdAt ?? "").localeCompare(String(a.createdAt ?? "")));
  return matching[0] ?? transactionSubscription;
}

export async function saveAiSubscription(userId: string, details: PaystackPaymentDetails) {
  const subscription = await resolveSubscription(details);
  const code = typeof subscription?.subscription_code === "string" ? subscription.subscription_code : null;
  const emailToken = typeof subscription?.email_token === "string" ? subscription.email_token : null;
  const nextPayment = typeof subscription?.next_payment_date === "string" ? new Date(subscription.next_payment_date) : null;
  const accessUntil = nextPayment && Number.isFinite(nextPayment.getTime())
    ? nextPayment
    : new Date(new Date().setMonth(new Date().getMonth() + 1));

  await db.user.update({
    where: { id: userId },
    data: {
      aiSubscriptionUntil: accessUntil,
      aiSubscriptionRenewalDisabledAt: null,
      ...(code ? { paystackSubscriptionCode: code } : {}),
      ...(code && emailToken ? { paystackEmailTokenEnc: sealPaystackToken(emailToken) } : {}),
    },
  });

  if (!code || !emailToken) {
    console.error("Paystack AI subscription cancellation details were not available after verification", {
      hasSubscriptionCode: Boolean(code),
      hasEmailToken: Boolean(emailToken),
    });
  }

  return { accessUntil, cancellationDetailsSaved: Boolean(code && emailToken) };
}

export async function recoverAiSubscriptionToken(userId: string, subscriptionCode: string) {
  const subscription = await paystackGet<PaystackSubscription>(`/subscription/${encodeURIComponent(subscriptionCode)}`);
  if (subscription?.subscription_code !== subscriptionCode || typeof subscription.email_token !== "string") return false;
  await db.user.update({
    where: { id: userId },
    data: { paystackEmailTokenEnc: sealPaystackToken(subscription.email_token) },
  });
  return true;
}

/** Recover cancellation credentials from the user's verified AI purchase if they were
 * not saved during the original checkout. Never returns Paystack secrets to a client. */
export async function recoverAiSubscriptionCredentials(userId: string) {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { aiSubscriptionUntil: true, aiSubscriptionRenewalDisabledAt: true, paystackSubscriptionCode: true, paystackEmailTokenEnc: true },
  });
  if (!user?.aiSubscriptionUntil || user.aiSubscriptionUntil <= new Date() || user.aiSubscriptionRenewalDisabledAt) return false;
  if (user.paystackSubscriptionCode && user.paystackEmailTokenEnc) return true;
  if (user.paystackSubscriptionCode) return recoverAiSubscriptionToken(userId, user.paystackSubscriptionCode);

  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return false;
  const payments = await db.payment.findMany({
    where: { userId, product: "ai", status: "paid" },
    orderBy: { paidAt: "desc" },
    take: 10,
    select: { reference: true, amountKobo: true, currency: true },
  });

  for (const payment of payments) {
    const txResponse = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(payment.reference)}`, {
      headers: { authorization: `Bearer ${secret}` }, cache: "no-store",
    }).catch(() => null);
    if (!txResponse?.ok) continue;
    const payload = await txResponse.json().catch(() => null);
    const tx = payload?.data;
    if (!payload?.status || tx?.status !== "success" || tx?.reference !== payment.reference || tx?.amount !== payment.amountKobo || tx?.currency !== payment.currency || tx?.metadata?.userId !== userId || tx?.metadata?.product !== "ai") continue;
    const subscription = await resolveSubscription(tx as PaystackPaymentDetails);
    const code = typeof subscription?.subscription_code === "string" ? subscription.subscription_code : null;
    const emailToken = typeof subscription?.email_token === "string" ? subscription.email_token : null;
    if (!code || !emailToken) continue;
    await db.user.update({
      where: { id: userId },
      data: { paystackSubscriptionCode: code, paystackEmailTokenEnc: sealPaystackToken(emailToken) },
    });
    return true;
  }
  return false;
}
