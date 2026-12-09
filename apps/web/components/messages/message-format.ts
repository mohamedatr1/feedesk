import { interpolate, type Locale } from "@/lib/i18n";
import { messagesCopy, type MessagesCopy } from "@/lib/copy/messages";
import { formatDecimalString, formatDateTime, type MessageSummary } from "@/lib/api";

export type MessageTone = "neutral" | "amber" | "green" | "red";

export type MessageStatusMeta = {
  label: string;
  tone: MessageTone;
  /** List / table second line when nothing more specific is known. */
  secondLine: string;
  filterLabel: string;
};

const STATUS_TONES: Record<string, MessageTone> = {
  pending: "neutral",
  submitting: "amber",
  provider_accepted: "amber",
  queued_by_provider: "amber",
  delivered: "green",
  failed: "red",
  unknown: "amber",
  cancelled: "neutral",
};

type StatusCopy = {
  label: string;
  secondLine: string;
  filterLabel: string;
};

/**
 * The only user-facing message vocabulary (design spec §2.1). Every label in
 * the product is birthed here; components never type a status word.
 */
function statusCopyMap(copy: MessagesCopy): Record<string, StatusCopy> {
  return {
    pending: {
      label: copy.statusPendingLabel,
      secondLine: copy.statusPendingSecond,
      filterLabel: copy.statusPendingFilter,
    },
    submitting: {
      label: copy.statusSubmittingLabel,
      secondLine: copy.statusSubmittingSecond,
      filterLabel: copy.statusSubmittingFilter,
    },
    provider_accepted: {
      label: copy.statusAcceptedLabel,
      secondLine: copy.statusAcceptedSecond,
      filterLabel: copy.statusAcceptedFilter,
    },
    queued_by_provider: {
      label: copy.statusQueuedLabel,
      secondLine: copy.statusQueuedSecond,
      filterLabel: copy.statusQueuedFilter,
    },
    delivered: {
      label: copy.statusDeliveredLabel,
      secondLine: copy.statusDeliveredSecond,
      filterLabel: copy.statusDeliveredFilter,
    },
    failed: {
      label: copy.statusFailedLabel,
      secondLine: copy.statusFailedSecond,
      filterLabel: copy.statusFailedFilter,
    },
    unknown: {
      label: copy.statusUnknownLabel,
      secondLine: copy.statusUnknownSecond,
      filterLabel: copy.statusUnknownFilter,
    },
    cancelled: {
      label: copy.statusCancelledLabel,
      secondLine: copy.statusCancelledSecond,
      filterLabel: copy.statusCancelledFilter,
    },
  };
}

export function messageStatusMeta(status: string, locale: Locale): MessageStatusMeta | null {
  const entry = statusCopyMap(messagesCopy(locale))[status];
  if (!entry) return null;
  return { ...entry, tone: STATUS_TONES[status] ?? "neutral" };
}

export function messageStatusLabel(status: string, locale: Locale): string {
  return messageStatusMeta(status, locale)?.label ?? "—";
}

export function messageFilterGroups(locale: Locale): Array<{ label: string; statuses: string[] }> {
  const copy = messagesCopy(locale);
  return [
    {
      label: copy.filterGroupUnfinished,
      statuses: ["pending", "submitting", "provider_accepted", "queued_by_provider"],
    },
    {
      label: copy.filterGroupFinished,
      statuses: ["delivered", "failed", "unknown", "cancelled"],
    },
  ];
}

/** `unknown` is a first-class state: amber, never red. */
export function messageSecondLine(
  message: Pick<
    MessageSummary,
    "internal_status" | "delivered_at" | "last_error_summary" | "next_attempt_at"
  >,
  formatted: (value: string | null) => string,
  locale: Locale,
): string {
  const copy = messagesCopy(locale);
  const meta = statusCopyMap(copy)[message.internal_status];

  if (
    message.next_attempt_at &&
    (message.internal_status === "pending" || message.internal_status === "submitting") &&
    new Date(message.next_attempt_at).getTime() > Date.now()
  ) {
    return interpolate(copy.retryAt, { time: formatted(message.next_attempt_at) });
  }

  if (message.internal_status === "delivered") {
    // An explicit delivery state with no timestamp: never invent one.
    return message.delivered_at
      ? interpolate(copy.deliveredAt, { time: formatted(message.delivered_at) })
      : copy.deliveredNoTime;
  }

  if (message.internal_status === "failed") {
    return message.last_error_summary?.trim() || copy.statusFailedSecond;
  }

  return meta?.secondLine ?? "—";
}

/** The single explainer line for a message detail page (§2.1). */
export function messageStatusExplainer(
  message: Pick<
    MessageSummary,
    "internal_status" | "delivered_at" | "last_error_summary"
  >,
  formatted: (value: string | null) => string,
  locale: Locale,
): string {
  const copy = messagesCopy(locale);
  switch (message.internal_status) {
    case "pending":
      return copy.explainerPending;
    case "submitting":
      return copy.explainerSubmitting;
    case "provider_accepted":
      return copy.explainerAccepted;
    case "queued_by_provider":
      return copy.explainerQueued;
    case "delivered":
      return message.delivered_at
        ? interpolate(copy.explainerDeliveredAt, {
            time: formatted(message.delivered_at),
          })
        : copy.explainerDelivered;
    case "failed": {
      const summary = message.last_error_summary?.trim();
      return summary
        ? interpolate(copy.explainerFailedWithSummary, { summary })
        : copy.explainerFailed;
    }
    case "unknown":
      return copy.explainerUnknown;
    case "cancelled":
      return copy.explainerCancelled;
    default:
      return "";
  }
}

export const TONE_BORDER: Record<MessageTone, string> = {
  neutral: "border-s-[var(--fd-line-strong)]",
  amber: "border-s-[var(--fd-amber)]",
  green: "border-s-[var(--fd-green)]",
  red: "border-s-[var(--fd-red)]",
};

export const TONE_TEXT: Record<MessageTone, string> = {
  neutral: "text-[var(--fd-ink-muted)]",
  amber: "text-[var(--fd-amber-text)]",
  green: "text-[var(--fd-green-text)]",
  red: "text-[var(--fd-red-text)]",
};

export function isTerminalMessageStatus(status: string): boolean {
  return ["provider_accepted", "queued_by_provider", "delivered", "failed", "unknown", "cancelled"].includes(
    status,
  );
}

export function formatMessageMoney(
  amount: string | null | undefined,
  currency: string | null | undefined,
): string {
  if (!amount || !currency) return "—";
  return `${currency} ${formatDecimalString(amount)}`;
}

export function middleTruncate(value: string, head = 8, tail = 2): string {
  if (value.length <= head + tail + 1) return value;
  return `${value.slice(0, head)}…${value.slice(-tail)}`;
}

/** Counted noun for the few places a count needs one (§9.5). */
export function messageNoun(locale: Locale, count: number): string {
  const copy = messagesCopy(locale);
  if (locale === "en") {
    const rule = new Intl.PluralRules("en").select(count);
    return rule === "one" ? copy.nounOne : copy.nounMany;
  }
  const rule = new Intl.PluralRules("ar").select(count);
  switch (rule) {
    case "zero":
      return copy.nounZero;
    case "one":
      return copy.nounOne;
    case "two":
      return copy.nounTwo;
    case "few":
      return copy.nounFew;
    default:
      return copy.nounMany;
  }
}

export function sumKnownCounts(
  counts: Partial<Record<string, number>> | null | undefined,
  statuses: string[],
): number | null {
  if (!counts) return null;
  let total = 0;
  for (const status of statuses) {
    const value = counts[status];
    if (typeof value !== "number") return null;
    total += value;
  }
  return total;
}

/** URL for the history list; filters and page are always URL-backed. */
export function messagesHref(params: {
  campaign_id?: string | null;
  status?: string | null;
  q?: string | null;
  page?: number | null;
}): string {
  const search = new URLSearchParams();
  if (params.campaign_id) search.set("campaign_id", params.campaign_id);
  if (params.status) search.set("status", params.status);
  if (params.q?.trim()) search.set("q", params.q.trim());
  if (params.page && params.page > 1) search.set("page", String(params.page));
  const query = search.toString();
  return query ? `/messages?${query}` : "/messages";
}

/** Default formatter for server timestamps (settings-aware at call sites). */
export function defaultDateFormatter(locale?: string | null, timeZone?: string | null) {
  return (value: string | null) =>
    value ? formatDateTime(value, { locale, timeZone }) : "—";
}
