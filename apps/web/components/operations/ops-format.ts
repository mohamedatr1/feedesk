"use client";

import { interpolate, type Locale } from "@/lib/i18n";
import { operationsCopy } from "@/lib/copy/operations";
import { formatNumber } from "@/lib/api";

export type OpsTone = "neutral" | "amber" | "green" | "red";

type JobStatusMeta = {
  label: string;
  tone: OpsTone;
  /** What the state means for the queue, in one short line. */
  meaning: string;
};

const JOB_STATUS_TONES: Record<string, OpsTone> = {
  pending: "neutral",
  claimed: "amber",
  retry: "amber",
  done: "green",
  succeeded: "green",
  failed: "red",
  cancelled: "neutral",
};

function jobStatusCopy(locale: Locale): Record<string, { label: string; meaning: string }> {
  const copy = operationsCopy(locale);
  return {
    pending: { label: copy.jobPendingLabel, meaning: copy.jobPendingMeaning },
    claimed: { label: copy.jobClaimedLabel, meaning: copy.jobClaimedMeaning },
    retry: { label: copy.jobRetryLabel, meaning: copy.jobRetryMeaning },
    done: { label: copy.jobDoneLabel, meaning: copy.jobDoneMeaning },
    succeeded: { label: copy.jobDoneLabel, meaning: copy.jobDoneMeaning },
    failed: { label: copy.jobFailedLabel, meaning: copy.jobFailedMeaning },
    cancelled: { label: copy.jobCancelledLabel, meaning: copy.jobCancelledMeaning },
  };
}

/**
 * Job statuses arrive as free strings from the queue backend. Known values get
 * a label; anything unrecognized is rendered verbatim with a neutral tone so a
 * new backend state never inherits a misleading word.
 */
export function jobStatusMeta(status: string, locale: Locale): JobStatusMeta | null {
  const entry = jobStatusCopy(locale)[status];
  if (!entry) return null;
  return { ...entry, tone: JOB_STATUS_TONES[status] ?? "neutral" };
}

export function jobStatusLabel(status: string, locale: Locale): string {
  return jobStatusMeta(status, locale)?.label ?? status;
}

export function jobStatusTone(status: string): OpsTone {
  return JOB_STATUS_TONES[status] ?? "neutral";
}

/** Counted noun for attempt counts, same rule set as messageNoun. */
export function attemptsLabel(locale: Locale, count: number): string {
  const copy = operationsCopy(locale);
  if (!Number.isFinite(count) || count <= 0) return copy.attemptsNone;
  if (locale === "en") {
    return count === 1 ? copy.attemptsOne : interpolate(copy.attemptsMany, { count: formatNumber(count) });
  }
  const rule = new Intl.PluralRules("ar").select(count);
  switch (rule) {
    case "one":
      return copy.attemptsOne;
    case "two":
      return copy.attemptsTwo;
    case "few":
      return interpolate(copy.attemptsFew, { count: formatNumber(count) });
    default:
      return interpolate(copy.attemptsMany, { count: formatNumber(count) });
  }
}

/**
 * Compare a server timestamp with the summary's `generated_at`. No ticking
 * clock: the console describes the moment the snapshot was produced.
 */
export function isPast(
  value: string | null | undefined,
  nowIso: string | null | undefined,
): boolean {
  if (!value || !nowIso) return false;
  const time = Date.parse(value);
  const now = Date.parse(nowIso);
  return Number.isFinite(time) && Number.isFinite(now) && time < now;
}

/** A short last-error cell: summary first, then the raw message, then the code. */
export function jobErrorText(job: {
  last_error_summary: string | null;
  last_error: string | null;
  last_error_code: string | null;
}): string | null {
  const summary = job.last_error_summary?.trim();
  if (summary) return summary;
  const raw = job.last_error?.trim();
  if (raw) return raw;
  return job.last_error_code?.trim() || null;
}

export function lastPage(total: number, pageSize: number): number {
  return Math.max(1, Math.ceil(total / Math.max(pageSize, 1)));
}
