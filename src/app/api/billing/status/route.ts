import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { recoverAiSubscriptionCredentials } from "@/lib/paystack-subscription";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ active: false, cancellable: false, renewalDisabled: false, accessUntil: null }, { status: 401 });

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { aiSubscriptionUntil: true, aiSubscriptionRenewalDisabledAt: true, paystackSubscriptionCode: true, paystackEmailTokenEnc: true }
  });
  const active = Boolean(user?.aiSubscriptionUntil && user.aiSubscriptionUntil > new Date());
  if (active && !user?.aiSubscriptionRenewalDisabledAt) await recoverAiSubscriptionCredentials(session.user.id);
  const latestUser = active ? await db.user.findUnique({
    where: { id: session.user.id },
    select: { aiSubscriptionUntil: true, aiSubscriptionRenewalDisabledAt: true, paystackSubscriptionCode: true, paystackEmailTokenEnc: true },
  }) : user;
  const renewalDisabled = Boolean(latestUser?.aiSubscriptionRenewalDisabledAt);

  return NextResponse.json({
    active,
    cancellable: active && !renewalDisabled && Boolean(latestUser?.paystackSubscriptionCode && latestUser?.paystackEmailTokenEnc),
    renewalDisabled: Boolean(latestUser?.aiSubscriptionRenewalDisabledAt),
    accessUntil: latestUser?.aiSubscriptionUntil?.toISOString() ?? null
  });
}
