"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Phone, TriangleAlert } from "lucide-react";
import { formatDecimalString, formatNumber, type CampaignRecipient } from "@/lib/api";
import { interpolate, useI18n } from "@/lib/i18n";
import { listSeparator, useCampaignsCopy } from "@/lib/copy/campaigns";
import { noticeText } from "@/components/campaigns/campaign-format";
import { Dialog } from "@/components/Dialog";

export function MessagePreviewDialog({
  open,
  recipients,
  initialIndex,
  onClose,
}: {
  open: boolean;
  recipients: CampaignRecipient[];
  initialIndex: number;
  onClose: () => void;
}) {
  const copy = useCampaignsCopy();
  const { locale, dir } = useI18n();
  const separator = listSeparator(locale);
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    if (open) setIndex(Math.max(0, Math.min(initialIndex, recipients.length - 1)));
  }, [open, initialIndex, recipients.length]);

  const recipient = recipients[index];
  if (!recipient) return null;

  const atStart = index <= 0;
  const atEnd = index >= recipients.length - 1;
  const PreviousIcon = dir === "rtl" ? ChevronRight : ChevronLeft;
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={copy.previewTitle}
      description={
        <span className="flex flex-wrap items-center gap-2">
          <bdi dir="auto">{recipient.guardian_name}</bdi>
          <span aria-hidden>·</span>
          <bdi dir="ltr">{recipient.phone}</bdi>
          <button
            type="button"
            className="fd-btn fd-btn-ghost h-11 w-11 px-0"
            aria-label={copy.previewCopyPhone}
            onClick={() => {
              navigator.clipboard?.writeText(recipient.phone).catch(() => undefined);
            }}
          >
            <Phone size={15} aria-hidden />
          </button>
        </span>
      }
    >
      <div
        className="max-h-[40vh] overflow-y-auto whitespace-pre-wrap rounded-[var(--fd-radius-control)] border border-[var(--fd-line)] bg-[var(--fd-surface-alt)] p-4 text-[15px] leading-[1.9] text-[var(--fd-ink)]"
        dir="auto"
        tabIndex={0}
        role="region"
        aria-label={copy.previewBodyAria}
      >
        {recipient.message}
      </div>

      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-[12px]">
        <div>
          <dt className="text-[var(--fd-ink-subtle)]">{copy.previewAmount}</dt>
          <dd className="tabular-nums">
            <bdi dir="ltr">
              {formatDecimalString(recipient.amount)} {recipient.currency}
            </bdi>
          </dd>
        </div>
        <div>
          <dt className="text-[var(--fd-ink-subtle)]">{copy.previewPeriods}</dt>
          <dd>{recipient.fee_periods.join(separator) || "—"}</dd>
        </div>
        <div>
          <dt className="text-[var(--fd-ink-subtle)]">{copy.previewStudents}</dt>
          <dd>{recipient.student_names.join(separator) || "—"}</dd>
        </div>
        <div>
          <dt className="text-[var(--fd-ink-subtle)]">{copy.previewBalances}</dt>
          <dd className="tabular-nums">{formatNumber(recipient.fee_balance_ids.length)}</dd>
        </div>
        <div>
          <dt className="text-[var(--fd-ink-subtle)]">{copy.previewChars}</dt>
          <dd className="tabular-nums">{formatNumber(recipient.message.length)}</dd>
        </div>
      </dl>

      {recipient.warnings.length > 0 && (
        <div className="mt-3 rounded-[var(--fd-radius-control)] bg-[var(--fd-amber-soft)] p-3">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[var(--fd-amber-text)]">
            <TriangleAlert size={14} aria-hidden />
            {copy.previewWarnings}
          </p>
          <ul className="mt-1 list-inside list-disc text-[12px] leading-5 text-[var(--fd-ink)]">
            {recipient.warnings.map((warning, warningIndex) => (
              <li key={`${warning.code}-${warningIndex}`}>
                {noticeText(locale, warning)}
              </li>
            ))}
          </ul>
        </div>
      )}

      <p role="status" className="mt-3 text-[11px] text-[var(--fd-ink-muted)]">
        {recipients.length > 1
          ? interpolate(copy.previewPosition, {
              index: formatNumber(index + 1),
              total: formatNumber(recipients.length),
            })
          : ""}
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          className="fd-btn fd-btn-secondary h-11"
          onClick={onClose}
          data-autofocus
        >
          {copy.previewClose}
        </button>
        {recipients.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="fd-btn fd-btn-secondary h-11 px-3 text-[12px]"
              onClick={() => setIndex((value) => Math.max(0, value - 1))}
              disabled={atStart}
              aria-label={interpolate(copy.previewPrevAria, {
                name: recipients[Math.max(0, index - 1)].guardian_name,
              })}
            >
              <PreviousIcon size={15} aria-hidden />
              {copy.previewPrev}
            </button>
            <button
              type="button"
              className="fd-btn fd-btn-secondary h-11 px-3 text-[12px]"
              onClick={() => setIndex((value) => Math.min(recipients.length - 1, value + 1))}
              disabled={atEnd}
              aria-label={interpolate(copy.previewNextAria, {
                name: recipients[Math.min(recipients.length - 1, index + 1)].guardian_name,
              })}
            >
              {copy.previewNext}
              <NextIcon size={15} aria-hidden />
            </button>
          </div>
        )}
      </div>
    </Dialog>
  );
}
