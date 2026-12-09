"use client";

import { formatDecimalString, formatNumber } from "@/lib/api";
import type { MessagingChannel } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { settingsCopy, type SettingsCopy } from "@/lib/copy/settings";

/**
 * Display helpers for the messaging-provider panel.
 *
 * The backend owns every value here. Unknown values are rendered verbatim
 * instead of being guessed, so a new provider mode never gets a misleading
 * label. Every label is locale-aware; English never falls back to Arabic.
 */

export function messagingChannels(
  locale: Locale,
): ReadonlyArray<{ value: MessagingChannel; label: string }> {
  const copy = settingsCopy(locale);
  return [
    { value: "local_sms", label: copy.channelLocalSms },
    { value: "sms", label: copy.channelSms },
  ];
}

export function isMessagingChannel(value: string | null | undefined): value is MessagingChannel {
  return value === "local_sms" || value === "sms";
}

export function channelLabel(
  channel: string | null | undefined,
  locale: Locale = "ar",
): string {
  if (!channel) return "—";
  const match = messagingChannels(locale).find((item) => item.value === channel);
  return match ? match.label : channel;
}

const CREDENTIAL_SOURCE_KEYS: Record<string, keyof SettingsCopy> = {
  env: "sourceEnv",
  environment: "sourceEnv",
  database: "sourceDatabase",
  db: "sourceDatabase",
  file: "sourceFile",
  vault: "sourceVault",
  secret_manager: "sourceVault",
  none: "sourceNone",
};

export function credentialSourceLabel(
  source: string | null | undefined,
  locale: Locale = "ar",
): string {
  if (!source) return "—";
  const key = CREDENTIAL_SOURCE_KEYS[source.toLowerCase()];
  return key ? settingsCopy(locale)[key] : source;
}

const TEST_MODE_KEYS: Record<string, keyof SettingsCopy> = {
  live: "modeLive",
  dry_run: "modeDryRun",
  fake: "modeFake",
  sandbox: "modeSandbox",
  allowlist: "modeAllowlist",
};

export function testModeLabel(
  mode: string | null | undefined,
  locale: Locale = "ar",
): string {
  const copy = settingsCopy(locale);
  if (!mode) return copy.modeUnset;
  const key = TEST_MODE_KEYS[mode.toLowerCase()];
  return key ? copy[key] : mode;
}

/**
 * Fail safe: only an explicit "live" mode counts as real sending. Anything
 * else (unknown, dry_run, fake) is presented as a simulation.
 */
export function isDryRunMode(mode: string | null | undefined): boolean {
  return (mode ?? "").toLowerCase() !== "live";
}

const OUTCOME_SUCCESS = new Set([
  "success",
  "sent",
  "delivered",
  "accepted",
  "queued",
  "ok",
  "simulated",
  "dry_run",
]);

/** Not delivered, but not a hard failure either. */
const OUTCOME_WARNING = new Set(["duplicate"]);

const OUTCOME_FAILURE = new Set([
  "error",
  "failed",
  "failure",
  "rejected",
  "blocked",
  "invalid",
  "denied",
  "rate_limited",
  "timeout",
]);

export function outcomeTone(
  outcome: string | null | undefined,
): "green" | "red" | "amber" | "neutral" {
  const value = (outcome ?? "").toLowerCase();
  if (OUTCOME_SUCCESS.has(value)) return "green";
  if (OUTCOME_FAILURE.has(value)) return "red";
  if (OUTCOME_WARNING.has(value)) return "amber";
  return "neutral";
}

const OUTCOME_KEYS: Record<string, keyof SettingsCopy> = {
  success: "outcomeSuccess",
  sent: "outcomeSent",
  delivered: "outcomeDelivered",
  accepted: "outcomeAccepted",
  queued: "outcomeQueued",
  duplicate: "outcomeDuplicate",
  ok: "outcomeOk",
  simulated: "outcomeSimulated",
  dry_run: "outcomeDryRun",
  error: "outcomeError",
  failed: "outcomeFailed",
  failure: "outcomeFailed",
  rejected: "outcomeRejected",
  blocked: "outcomeBlocked",
  invalid: "outcomeInvalid",
  denied: "outcomeDenied",
  rate_limited: "outcomeRateLimited",
  timeout: "outcomeTimeout",
  unknown: "outcomeUnknown",
};

export function outcomeLabel(
  outcome: string | null | undefined,
  locale: Locale = "ar",
): string {
  const copy = settingsCopy(locale);
  if (!outcome) return copy.outcomeNone;
  const key = OUTCOME_KEYS[outcome.toLowerCase()];
  return key ? copy[key] : outcome;
}

const PREFLIGHT_KEYS: Record<string, keyof SettingsCopy> = {
  ok: "preflightPassed",
  success: "preflightPassed",
  sufficient: "preflightSufficient",
  insufficient: "preflightInsufficient",
  blocked: "outcomeBlocked",
  unavailable: "preflightUnavailable",
  dry_run: "outcomeDryRun",
};

export function preflightLabel(
  preflight: boolean | string | null | undefined,
  locale: Locale = "ar",
): string {
  const copy = settingsCopy(locale);
  if (typeof preflight === "boolean") {
    return preflight ? copy.preflightPassed : copy.preflightFailed;
  }
  if (!preflight) return "—";
  const key = PREFLIGHT_KEYS[preflight.toLowerCase()];
  return key ? copy[key] : preflight;
}

/** Money stays a string unless the API already returned a number. */
export function formatBalanceValue(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return "—";
  if (typeof value === "number") {
    return Number.isFinite(value) ? formatNumber(value) : "—";
  }
  const trimmed = value.trim();
  return trimmed ? formatDecimalString(trimmed) : "—";
}

/** Conservative E.164 check used before calling the test-send endpoint. */
export const E164_PATTERN = /^\+[1-9]\d{7,14}$/;

export function isE164(value: string): boolean {
  return E164_PATTERN.test(value.trim());
}
