"use server";

import { revalidatePath } from "next/cache";
import {
  toggleSubscriptionPause,
  toggleSubscriptionCancellation,
  toggleSubscriptionArchivization,
  deleteSubscription,
} from "@/_lib/subscriptions";

export async function toggleSubscriptionPauseAction(subscriptionId: string) {
  const result = await toggleSubscriptionPause(subscriptionId);

  if (result.ok) {
    revalidatePath("/");
  }

  return result;
}

export async function toggleSubscriptionCancellationAction(
  subscriptionId: string,
) {
  const result = await toggleSubscriptionCancellation(subscriptionId);

  if (result.ok) {
    revalidatePath("/");
  }

  return result;
}

export async function toggleSubscriptionArchivizationAction(
  subscriptionId: string,
) {
  const result = await toggleSubscriptionArchivization(subscriptionId);

  if (result.ok) {
    revalidatePath("/");
  }

  return result;
}

export async function deleteSubscriptionAction(subscriptionId: string) {
  const result = await deleteSubscription(subscriptionId);

  if (result.ok) {
    revalidatePath("/");
  }
  return result;
}
