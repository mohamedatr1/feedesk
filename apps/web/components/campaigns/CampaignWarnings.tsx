"use client";

import { TriangleAlert } from "lucide-react";
import { formatNumber, type CampaignNotice } from "@/lib/api";
import { interpolate, useI18n } from "@/lib/i18n";
import { useCampaignsCopy } from "@/lib/copy/campaigns";
import { noticeText } from "@/components/campaigns/campaign-format";

export function CampaignWarnings({
  warnings,
  canApprove,
  acknowledged = false,
}: {
  warnings: CampaignNotice[];
  canApprove: boolean;
  acknowledged?: boolean;
}) {
  const copy = useCampaignsCopy();
  const { locale } = useI18n();
  if (!warnings || warnings.length === 0) return null;

  return (
    <section
      className="rounded-[var(--fd-radius-card)] border border-[var(--fd-line)] bg-[var(--fd-amber-soft)] p-4"
      aria-labelledby="campaign-warnings-title"
    >
      <h2
        id="campaign-warnings-title"
        className="flex items-center gap-2 text-[13px] font-semibold text-[var(--fd-amber-text)]"
      >
        <TriangleAlert size={16} aria-hidden />
        {interpolate(
          acknowledged ? copy.warningsAcknowledgedTitle : copy.warningsTitle,
          { count: formatNumber(warnings.length) },
        )}
      </h2>
      <ul className="mt-2 space-y-2">
        {warnings.map((warning, index) => (
          <li
            key={`${warning.code}-${index}`}
            className="flex flex-wrap items-start justify-between gap-2 text-[13px] leading-6 text-[var(--fd-ink)]"
          >
            <span className="flex min-w-0 items-start gap-2">
              <TriangleAlert
                size={14}
                className="mt-1 shrink-0 text-[var(--fd-amber-text)]"
                aria-hidden
              />
              <span>{noticeText(locale, warning)}</span>
            </span>
            <span className="flex items-center gap-2">
              {warning.count != null && (
                <span className="whitespace-nowrap text-[11px] text-[var(--fd-amber-text)]">
                  {interpolate(copy.warningsCount, {
                    count: formatNumber(warning.count),
                  })}
                </span>
              )}
              <bdi dir="ltr" lang="en" className="text-[10px] text-[var(--fd-ink-subtle)]">
                {warning.code}
              </bdi>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[11px] leading-5 text-[var(--fd-amber-text)]">
        {acknowledged
          ? copy.warningsAckNote
          : canApprove
            ? copy.warningsCanApproveNote
            : copy.warningsOtherNote}
      </p>
    </section>
  );
}
