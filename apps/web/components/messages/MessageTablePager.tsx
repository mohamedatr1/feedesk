"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatNumber } from "@/lib/api";
import { interpolate } from "@/lib/i18n";
import { useMessagesCopy } from "@/lib/copy/messages";

/**
 * Locale-aware pager for the message log and the operations lists.
 * Mirrors the shared imports pager's styling and behaviour, but every label is
 * taken from the active language instead of being fixed Arabic.
 */
export function MessageTablePager({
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
  itemLabel: string;
}) {
  const copy = useMessagesCopy();
  const totalPages = Math.max(1, Math.ceil(total / Math.max(pageSize, 1)));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const from = total === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const to = Math.min(safePage * pageSize, total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--fd-line)] px-5 py-3 text-[11px] text-[var(--fd-ink-subtle)]">
      <span aria-live="polite">
        {total === 0
          ? interpolate(copy.pagerEmpty, { itemLabel })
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
          <ChevronLeft size={15} aria-hidden className="rtl:rotate-180" />
          {copy.pagerPrevious}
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
          {copy.pagerNext}
          <ChevronRight size={15} aria-hidden className="rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}
