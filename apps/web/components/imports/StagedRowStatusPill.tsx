"use client";

import { StatusPill } from "@/components/StatusPill";
import type { StagedRowStatus } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { importsCopy, type ImportsCopyKey } from "@/lib/copy/imports";

const LABEL_KEYS: Record<StagedRowStatus, ImportsCopyKey> = {
  valid: "rowValid",
  warning: "rowWarning",
  invalid: "rowInvalid",
  excluded: "rowExcluded",
};

const TONES: Record<StagedRowStatus, "neutral" | "amber" | "green" | "red"> = {
  valid: "green",
  warning: "amber",
  invalid: "red",
  excluded: "neutral",
};

export function StagedRowStatusPill({ status }: { status: StagedRowStatus }) {
  const { locale } = useI18n();
  const key = LABEL_KEYS[status];
  return (
    <StatusPill tone={TONES[status] ?? "neutral"}>
      {key ? importsCopy(locale)[key] : status}
    </StatusPill>
  );
}
