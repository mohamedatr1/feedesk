"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatNumber } from "@/lib/api";
import { interpolate, useI18n } from "@/lib/i18n";
import { importsCopy } from "@/lib/copy/imports";

export function TablePager({
  page,
  pageSize,
  total,
  onPage,
  busy = false,
  itemLabel,
}: {
  page: number;
  pageSize: number;
  total: number;
  onPage: (page: number) => void;
  busy?: boolean;
  itemLabel?: string;
}) {
  const { locale, dir } = useI18n();
  const copy = importsCopy(locale);
  const totalPages = Math.max(1, Math.ceil(total / Math.max(pageSize, 1)));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const from = total === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const to = Math.min(safePage * pageSize, total);
  // Never let an Arabic label leak into the English interface.
  const label =
    locale === "en" && itemLabel && /[\u0600-\u06FF]/.test(itemLabel)
      ? copy.recordNoun
      : itemLabel ?? copy.recordNoun;
  const PreviousIcon = dir === "rtl" ? ChevronRight : ChevronLeft;
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--fd-line)] px-5 py-3 text-[11px] text-[var(--fd-ink-subtle)]">
      <span aria-live="polite">
        {total === 0
          ? interpolate(copy.pagerEmpty, { label })
          : interpolate(copy.pagerShowing, {
              from: formatNumber(from),
              to: formatNumber(to),
              total: formatNumber(total),
            })}
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="fd-btn fd-btn-secondary h-11 px-3 text-[12px]"
          onClick={() => onPage(safePage - 1)}
          disabled={busy || safePage <= 1}
          aria-label={copy.pagerPreviousAria}
        >
          <PreviousIcon size={15} aria-hidden />
          {copy.previous}
        </button>
        <span className="tabular-nums" aria-hidden>
          {formatNumber(safePage)} / {formatNumber(totalPages)}
        </span>
        <button
          type="button"
          className="fd-btn fd-btn-secondary h-11 px-3 text-[12px]"
          onClick={() => onPage(safePage + 1)}
          disabled={busy || safePage >= totalPages}
          aria-label={copy.pagerNextAria}
        >
          {copy.next}
          <NextIcon size={15} aria-hidden />
        </button>
      </div>
    </div>
  );
}
