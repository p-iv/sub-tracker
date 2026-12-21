"use server";

import { revalidatePath } from "next/cache";
import { toggleSubscriptionPause } from "@/_lib/subscriptions";

export async function toggleSubscriptionPauseAction(subscriptionId: string) {
  const result = await toggleSubscriptionPause(subscriptionId);

  if (result.ok) {
    revalidatePath("/");
  }

  return result;
}
