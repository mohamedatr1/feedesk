"use client";

import { Ban, RotateCcw, TriangleAlert } from "lucide-react";
import { formatNumber } from "@/lib/api";
import { interpolate, useI18n } from "@/lib/i18n";
import { importsCopy } from "@/lib/copy/imports";

/**
 * The bulk bar for the current page. It stays visible while the import is
 * reviewable and disables actions rather than hiding them, so the available
 * operations are always discoverable.
 */
export function BulkExclusionBar({
  selectedCount,
  pageCount,
  invalidCount,
  busy,
  disabled,
  onClear,
  onExcludeSelected,
  onRestoreSelected,
  onExcludeInvalid,
}: {
  selectedCount: number;
  pageCount: number;
  invalidCount: number;
  busy: boolean;
  disabled: boolean;
  onClear: () => void;
  onExcludeSelected: () => void;
  onRestoreSelected: () => void;
  onExcludeInvalid: () => void;
}) {
  const { locale } = useI18n();
  const copy = importsCopy(locale);

  return (
    <div
      role="group"
      aria-label={copy.bulkGroupAria}
      className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--fd-line)] px-5 py-3"
    >
      <div className="flex flex-wrap items-center gap-2 text-[12px] text-[var(--fd-ink-muted)]">
        <span>
          {copy.bulkSelectedBefore}{" "}
          <bdi className="font-semibold tabular-nums text-[var(--fd-ink)]">
            {formatNumber(selectedCount)}
          </bdi>{" "}
          {interpolate(copy.bulkSelectedMiddle, { count: formatNumber(pageCount) })}
        </span>
        {selectedCount > 0 && (
          <button
            type="button"
            onClick={onClear}
            disabled={busy}
            className="fd-btn fd-btn-ghost h-11 px-2 text-[12px]"
          >
            {copy.clearSelection}
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onExcludeSelected}
          disabled={disabled || selectedCount === 0}
          className="fd-btn fd-btn-secondary h-11 px-3 text-[12px]"
        >
          <Ban size={15} aria-hidden />
          {copy.excludeSelected}
        </button>
        <button
          type="button"
          onClick={onRestoreSelected}
          disabled={disabled || selectedCount === 0}
          className="fd-btn fd-btn-secondary h-11 px-3 text-[12px]"
        >
          <RotateCcw size={15} aria-hidden />
          {copy.restoreSelected}
        </button>
        <button
          type="button"
          onClick={onExcludeInvalid}
          disabled={disabled || invalidCount === 0}
          className="fd-btn fd-btn-secondary h-11 px-3 text-[12px]"
          title={copy.excludeInvalidTitle}
        >
          <TriangleAlert size={15} aria-hidden />
          {copy.excludeInvalid}
          <bdi className="tabular-nums">({formatNumber(invalidCount)})</bdi>
        </button>
      </div>
    </div>
  );
}
