import type { GuardianCandidateRow } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { importsCopy, type ImportsCopyKey } from "@/lib/copy/imports";

export type GuardianTone = "neutral" | "amber" | "green" | "red";

type StatusMeta = {
  label: string;
  tone: GuardianTone;
  hint: string;
};

type StatusKeys = {
  label: ImportsCopyKey;
  hint: ImportsCopyKey;
  tone: GuardianTone;
};

/**
 * Row-level matching states. An unknown status renders its raw value with a
 * neutral tone so a new backend state never inherits a wrong sentence.
 */
const STATUS_KEYS: Record<string, StatusKeys> = {
  exact: { label: "guardianExactLabel", hint: "guardianExactHint", tone: "green" },
  same_name: { label: "guardianSameNameLabel", hint: "guardianSameNameHint", tone: "amber" },
  shared_phone: {
    label: "guardianSharedPhoneLabel",
    hint: "guardianSharedPhoneHint",
    tone: "amber",
  },
  ambiguous: { label: "guardianAmbiguousLabel", hint: "guardianAmbiguousHint", tone: "amber" },
  manual: { label: "guardianManualLabel", hint: "guardianManualHint", tone: "neutral" },
};

export function guardianStatusMeta(status: string, locale: Locale): StatusMeta {
  const keys = STATUS_KEYS[status];
  if (!keys) {
    return {
      label: status?.trim() ? status : "—",
      tone: "neutral",
      hint: "",
    };
  }
  const copy = importsCopy(locale);
  return {
    label: copy[keys.label],
    tone: keys.tone,
    hint: copy[keys.hint],
  };
}

const MATCH_KEYS: Record<string, ImportsCopyKey> = {
  exact: "matchExact",
  name: "matchName",
  phone: "matchPhone",
};

export function guardianMatchLabel(match: string, locale: Locale): string {
  const key = MATCH_KEYS[match];
  if (key) return importsCopy(locale)[key];
  return match?.trim() ? match : "—";
}

const MATCH_TONES: Record<string, GuardianTone> = {
  exact: "green",
  name: "amber",
  phone: "amber",
};

export function guardianMatchTone(match: string): GuardianTone {
  return MATCH_TONES[match] ?? "neutral";
}

/**
 * The resolution action is only useful when the backend returned candidates
 * or the row is explicitly waiting for a manual decision.
 */
export function needsGuardianResolution(item: GuardianCandidateRow): boolean {
  return (
    (item.candidates ?? []).length > 0 ||
    item.mode === "manual" ||
    item.status === "manual" ||
    item.status === "ambiguous"
  );
}

const COUNT_KEYS: Array<{ key: string; label: ImportsCopyKey }> = [
  { key: "ambiguous", label: "guardianAmbiguousLabel" },
  { key: "same_name", label: "guardianSameNameLabel" },
  { key: "shared_phone", label: "guardianSharedPhoneLabel" },
  { key: "manual", label: "guardianManualLabel" },
];

/** A compact "N · label" summary for the counts the contract returns. */
export function guardianCountsSummary(
  counts: {
    ambiguous: number;
    same_name: number;
    shared_phone: number;
    manual: number;
  },
  locale: Locale,
): Array<{ key: string; label: string; count: number }> {
  const copy = importsCopy(locale);
  return COUNT_KEYS.map(({ key, label }) => ({
    key,
    label: copy[label],
    count: counts[key as keyof typeof counts],
  })).filter((item) => item.count > 0);
}
