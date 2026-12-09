"use client";

import { formatDecimalString } from "@/lib/api";
import type { ExcludedRecord } from "@/lib/api";
import { interpolate, useI18n } from "@/lib/i18n";
import { useCampaignsCopy } from "@/lib/copy/campaigns";
import { exclusionHint, noticeText } from "@/components/campaigns/campaign-format";

export function ExcludedTable({
  excluded,
  campaignName,
  frozen = false,
}: {
  excluded: ExcludedRecord[];
  campaignName: string;
  frozen?: boolean;
}) {
  const copy = useCampaignsCopy();
  const { locale } = useI18n();
  if (!excluded || excluded.length === 0) return null;

  return (
    <section
      id="excluded-panel"
      className="fd-card overflow-hidden"
      aria-labelledby="excluded-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--fd-line)] px-5 py-4">
        <h2 id="excluded-title" className="text-sm font-semibold text-[var(--fd-ink)]">
          {interpolate(copy.excludedTitle, { count: excluded.length })}
        </h2>
        <p className="text-[11px] text-[var(--fd-ink-subtle)]">
          {frozen ? copy.excludedFrozen : copy.excludedDescription}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="fd-table min-w-0 lg:min-w-[640px]">
          <caption className="sr-only">
            {interpolate(copy.excludedCaption, { name: campaignName })}
          </caption>
          <thead>
            <tr>
              <th scope="col">{copy.excludedGuardian}</th>
              <th scope="col" className="hidden lg:table-cell">{copy.excludedPhone}</th>
              <th scope="col">{copy.excludedAmount}</th>
              <th scope="col" className="hidden md:table-cell">{copy.excludedCurrency}</th>
              <th scope="col">{copy.excludedReason}</th>
            </tr>
          </thead>
          <tbody>
            {excluded.map((record, index) => {
              // Detail responses omit full phones; preview responses keep both.
              // Always prefer the masked value so preview data never leaks here.
              const displayPhone = record.phone_masked || record.phone;
              return (
                <tr
                  key={record.key ?? `${record.guardian_id}-${record.currency ?? index}`}
                  className="hover:bg-[var(--fd-surface-alt)]"
                >
                  <th
                    scope="row"
                    className="min-w-[110px] bg-transparent text-start align-top text-[13px] font-normal text-[var(--fd-ink)] sm:min-w-[160px]"
                  >
                    <bdi dir="auto" className="font-medium">
                      {record.guardian_name || "—"}
                    </bdi>
                    <p className="mt-0.5 text-[11px] text-[var(--fd-ink-subtle)] lg:hidden">
                      {displayPhone ? (
                        <bdi dir="ltr">{displayPhone}</bdi>
                      ) : (
                        copy.excludedNoPhone
                      )}
                    </p>
                  </th>
                  <td className="align-top whitespace-nowrap hidden lg:table-cell">
                    {displayPhone ? (
                      <bdi dir="ltr">{displayPhone}</bdi>
                    ) : (
                      <span className="text-[var(--fd-ink-subtle)]">—</span>
                    )}
                  </td>
                  <td className="align-top whitespace-nowrap tabular-nums">
                    <bdi dir="ltr">
                      {formatDecimalString(record.amount)}
                      {record.currency ? (
                        <span className="ms-1 text-[11px] text-[var(--fd-ink-subtle)] md:hidden">
                          {record.currency}
                        </span>
                      ) : null}
                    </bdi>
                  </td>
                  <td className="align-top hidden md:table-cell">
                    {record.currency ? (
                      <bdi dir="ltr" lang="en" className="text-[11px] text-[var(--fd-ink-muted)]">
                        {record.currency}
                      </bdi>
                    ) : (
                      <span className="text-[var(--fd-ink-subtle)]">—</span>
                    )}
                  </td>
                  <td className="align-top">
                    <ul className="space-y-1">
                      {record.reasons.map((reason, reasonIndex) => {
                        const hint = exclusionHint(reason.code, locale);
                        return (
                          <li key={`${reason.code}-${reasonIndex}`} className="text-[12px] leading-5">
                            <span className="text-[var(--fd-ink)]">
                              {noticeText(locale, reason)}
                            </span>
                            {hint && (
                              <span className="block text-[11px] text-[var(--fd-ink-subtle)]">
                                {hint}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
