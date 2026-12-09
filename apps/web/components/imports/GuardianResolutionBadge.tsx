"use client";

import { StatusPill } from "@/components/StatusPill";
import { guardianStatusMeta } from "@/components/imports/guardian-format";
import type { GuardianCandidateRow } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { importsCopy } from "@/lib/copy/imports";

/**
 * Compact row marker for the one state that blocks confirmation. The full
 * explanation lives in the row's dialog and the ambiguity notice.
 */
export function GuardianResolutionBadge({ item }: { item: GuardianCandidateRow }) {
  const { locale } = useI18n();
  if (item.status !== "ambiguous") return null;
  const meta = guardianStatusMeta(item.status, locale);

  return (
    <span className="inline-flex" title={meta.hint || undefined}>
      <StatusPill tone="amber">
        {meta.label}
        <span className="sr-only">{importsCopy(locale).guardianNeedsDecisionSr}</span>
      </StatusPill>
    </span>
  );
}
