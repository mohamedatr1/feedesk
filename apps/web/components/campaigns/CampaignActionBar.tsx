"use client";

import Link from "next/link";
import { Ban, ClipboardCheck, Lock, Pencil } from "lucide-react";
import { formatDateTime, formatNumber } from "@/lib/api";
import type { CampaignDetail } from "@/lib/api";
import { interpolate } from "@/lib/i18n";
import { useCampaignsCopy } from "@/lib/copy/campaigns";

export function CampaignActionBar({
  campaign,
  canEdit,
  canSubmit,
  canApprove,
  busy = false,
  blockedReason,
  locale,
  timeZone,
  onEdit,
  onSubmit,
  onApprove,
  onCancel,
}: {
  campaign: CampaignDetail;
  canEdit: boolean;
  canSubmit: boolean;
  canApprove: boolean;
  busy?: boolean;
  blockedReason?: string | null;
  locale?: string | null;
  timeZone?: string | null;
  onEdit: () => void;
  onSubmit: () => void;
  onApprove: () => void;
  onCancel: () => void;
}) {
  const copy = useCampaignsCopy();
  const status = campaign.status;
  const date = (value: string | null) =>
    value ? formatDateTime(value, { locale, timeZone }) : "—";

  const counts = (
    <span className="text-[12px] text-[var(--fd-ink-muted)]">
      {copy.barRecipients}{" "}
      <span className="font-semibold tabular-nums text-[var(--fd-ink)]">
        {formatNumber(campaign.recipient_count)}
      </span>
      {" · "}
      {copy.barExcluded}{" "}
      <span className="tabular-nums">{formatNumber(campaign.excluded_count)}</span>
      {" · "}
      {copy.barWarnings}{" "}
      <span className="tabular-nums">{formatNumber(campaign.warnings.length)}</span>
    </span>
  );

  return (
    <div className="sticky bottom-0 z-20 mt-6 rounded-t-[var(--fd-radius-card)] border border-[var(--fd-line)] bg-[var(--fd-surface)]/95 px-4 py-4 shadow-[var(--fd-shadow-pop)] backdrop-blur">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          {status === "draft" && counts}
          {status === "awaiting_approval" && (
            <p className="text-[12px] text-[var(--fd-ink-muted)]">
              {interpolate(copy.barAwaitingSince, { date: date(campaign.submitted_at) })}
            </p>
          )}
          {status === "approved" && (
            <p className="flex flex-wrap items-center gap-2 text-[12px] text-[var(--fd-green-text)]">
              <Lock size={14} aria-hidden />
              {copy.barApprovedLocked}
              {campaign.pending_job_count != null && (
                <span className="text-[var(--fd-ink-muted)]">
                  ·{" "}
                  {interpolate(copy.barMessagesPending, {
                    count: formatNumber(campaign.pending_job_count),
                  })}
                </span>
              )}
            </p>
          )}
          {status === "cancelled" && (
            <p className="flex items-center gap-2 text-[12px] text-[var(--fd-ink-muted)]">
              <Ban size={14} aria-hidden />
              {interpolate(copy.barCancelled, { date: date(campaign.cancelled_at) })}
            </p>
          )}

          {status === "draft" && !campaign.can_submit && blockedReason && (
            <p id="submit-blocked-reason" className="mt-1 text-[11px] text-[var(--fd-ink-muted)]">
              {blockedReason}
            </p>
          )}
          {status === "awaiting_approval" && !campaign.can_approve && blockedReason && (
            <p id="submit-blocked-reason" className="mt-1 text-[11px] text-[var(--fd-ink-muted)]">
              {blockedReason}
            </p>
          )}
          {status === "awaiting_approval" && !canApprove && (
            <p className="mt-1 text-[11px] text-[var(--fd-ink-muted)]">
              {copy.barApproveRestricted}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {status === "cancelled" && (
            <Link href="/campaigns" className="fd-btn fd-btn-secondary h-11">
              {copy.backToCampaigns}
            </Link>
          )}

          {status === "approved" && (
            <>
              <Link href="/campaigns" className="fd-btn fd-btn-secondary h-11">
                {copy.backToCampaigns}
              </Link>
              {canApprove && campaign.can_cancel && (
                <button
                  type="button"
                  className="fd-btn fd-btn-ghost h-11 text-[var(--fd-red-text)] hover:bg-[var(--fd-red-soft)]"
                  onClick={onCancel}
                  disabled={busy}
                >
                  {copy.barCancel}
                </button>
              )}
            </>
          )}

          {status === "awaiting_approval" && (
            <>
              {canApprove && (
                <button
                  type="button"
                  className="fd-btn fd-btn-primary h-11"
                  onClick={onApprove}
                  disabled={busy || !campaign.can_approve}
                  aria-describedby={
                    !campaign.can_approve && blockedReason ? "submit-blocked-reason" : undefined
                  }
                >
                  <ClipboardCheck size={16} aria-hidden />
                  {copy.barApprove}
                </button>
              )}
              {canEdit && campaign.can_cancel && (
                <button
                  type="button"
                  className="fd-btn fd-btn-ghost h-11 text-[var(--fd-red-text)] hover:bg-[var(--fd-red-soft)]"
                  onClick={onCancel}
                  disabled={busy}
                >
                  {copy.barCancel}
                </button>
              )}
            </>
          )}

          {status === "draft" && (
            <>
              {canEdit && campaign.can_cancel && (
                <button
                  type="button"
                  className="fd-btn fd-btn-ghost h-11 text-[var(--fd-red-text)] hover:bg-[var(--fd-red-soft)]"
                  onClick={onCancel}
                  disabled={busy}
                >
                  {copy.barCancel}
                </button>
              )}
              {canEdit && (
                <button
                  type="button"
                  className="fd-btn fd-btn-secondary h-11"
                  onClick={onEdit}
                  disabled={busy}
                >
                  <Pencil size={15} aria-hidden />
                  {copy.barEdit}
                </button>
              )}
              {canSubmit && (
                <button
                  type="button"
                  className="fd-btn fd-btn-primary h-11"
                  onClick={onSubmit}
                  disabled={busy || !campaign.can_submit}
                  aria-describedby={
                    !campaign.can_submit && blockedReason ? "submit-blocked-reason" : undefined
                  }
                >
                  <ClipboardCheck size={15} aria-hidden />
                  {copy.barSubmit}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
