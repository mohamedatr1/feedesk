"use client";

import { TriangleAlert } from "lucide-react";
import { formatNumber, type CampaignDetail, type CampaignNotice } from "@/lib/api";
import { interpolate, useI18n } from "@/lib/i18n";
import { useCampaignsCopy } from "@/lib/copy/campaigns";
import { Dialog } from "@/components/Dialog";
import { CampaignDialogSummary } from "@/components/campaigns/CampaignDialogSummary";
import { noticeText } from "@/components/campaigns/campaign-format";

export function SubmitCampaignDialog({
  open,
  campaign,
  busy,
  error,
  blockedReasons,
  onClose,
  onConfirm,
}: {
  open: boolean;
  campaign: CampaignDetail;
  busy: boolean;
  error: string | null;
  blockedReasons: CampaignNotice[] | null;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const copy = useCampaignsCopy();
  const { locale } = useI18n();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={copy.submitTitle}
      description={copy.submitDescription}
      busy={busy}
    >
      <CampaignDialogSummary campaign={campaign} />

      {campaign.warnings.length > 0 && (
        <ul className="mt-3 space-y-1 text-[12px] leading-6 text-[var(--fd-ink)]">
          {campaign.warnings.map((warning, index) => (
            <li key={`${warning.code}-${index}`} className="flex items-start gap-2">
              <TriangleAlert
                size={14}
                className="mt-1 shrink-0 text-[var(--fd-amber-text)]"
                aria-hidden
              />
              <span>
                {noticeText(locale, warning)}
                {warning.count != null
                  ? interpolate(copy.submitWarningCount, {
                      count: formatNumber(warning.count),
                    })
                  : ""}
              </span>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-3 rounded-[var(--fd-radius-control)] bg-[var(--fd-brand-soft)] px-3 py-2 text-[12px] leading-6 text-[var(--fd-ink-muted)]">
        {copy.submitNoSend}
      </p>

      {blockedReasons && blockedReasons.length > 0 && (
        <div
          role="alert"
          className="mt-3 rounded-[var(--fd-radius-control)] bg-[var(--fd-red-soft)] p-3 text-[12px] leading-6 text-[var(--fd-red-text)]"
        >
          <p className="font-semibold">{copy.submitBlockedTitle}</p>
          <ul className="mt-1 list-inside list-disc">
            {blockedReasons.map((reason, index) => (
              <li key={`${reason.code}-${index}`}>{noticeText(locale, reason)}</li>
            ))}
          </ul>
        </div>
      )}

      {error && (
        <p
          role="alert"
          className="mt-3 rounded-[var(--fd-radius-control)] bg-[var(--fd-red-soft)] px-3 py-2 text-[12px] text-[var(--fd-red-text)]"
        >
          {error}
        </p>
      )}

      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          className="fd-btn fd-btn-secondary h-11"
          onClick={onClose}
          disabled={busy}
          data-autofocus
        >
          {copy.cancel}
        </button>
        <button
          type="button"
          className="fd-btn fd-btn-primary h-11"
          onClick={onConfirm}
          disabled={busy}
        >
          {busy ? copy.submitBusy : copy.submitConfirm}
        </button>
      </div>
    </Dialog>
  );
}
