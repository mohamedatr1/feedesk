"use client";

import { Lock, ShieldCheck, Trash } from "lucide-react";
import { formatDateTime } from "@/lib/api";
import type { MessagingProviderStatus } from "@/lib/api";
import { interpolate, useI18n } from "@/lib/i18n";
import { useSettingsCopy } from "@/lib/copy/settings";
import { useDateLocale } from "@/lib/session";
import { StatusPill } from "@/components/StatusPill";
import { channelLabel, credentialSourceLabel, testModeLabel } from "./provider-format";

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-[11px] font-medium text-[var(--fd-ink-subtle)]">{label}</dt>
      <dd className="mt-1 text-[13px] font-semibold leading-6 text-[var(--fd-ink)]">
        {children}
      </dd>
    </div>
  );
}

export function ProviderStatusCard({
  status,
  timeZone,
  onRevoke,
  revokeBusy = false,
}: {
  status: MessagingProviderStatus;
  timeZone?: string | null;
  onRevoke: () => void;
  revokeBusy?: boolean;
}) {
  const { locale } = useI18n();
  const copy = useSettingsCopy();
  const dateLocale = useDateLocale();
  const liveBlocked = !status.live_send_available;

  return (
    <section className="fd-card overflow-hidden" aria-labelledby="provider-status-title">
      <div className="border-b border-[var(--fd-line)] bg-[var(--fd-surface-alt)] px-5 py-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 id="provider-status-title" className="text-sm font-semibold text-[var(--fd-ink)]">
              {copy.statusTitle}
            </h3>
            <p className="mt-0.5 text-[11px] leading-5 text-[var(--fd-ink-muted)]">
              {copy.statusSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusPill tone={status.configured ? "green" : "red"}>
              {status.configured ? copy.configured : copy.notConfigured}
            </StatusPill>
            <StatusPill tone="neutral">
              <bdi dir="ltr">{status.provider || "—"}</bdi>
            </StatusPill>
          </div>
        </div>
      </div>

      <div className="space-y-4 px-5 py-4">
        {status.credential_error && (
          <p
            role="alert"
            className="rounded-[var(--fd-radius-control)] bg-[var(--fd-red-soft)] px-3 py-2 text-[12px] leading-5 text-[var(--fd-red-text)]"
          >
            <span className="font-semibold">{copy.credentialErrorLabel}</span>
            <bdi dir="auto">{status.credential_error}</bdi>
          </p>
        )}

        <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
          <Fact label={copy.provider}>
            <bdi dir="ltr">{status.provider || "—"}</bdi>
          </Fact>
          <Fact label={copy.channel}>{channelLabel(status.channel, locale)}</Fact>
          <Fact label={copy.senderId}>
            {status.sender_id ? <bdi dir="ltr">{status.sender_id}</bdi> : "—"}
          </Fact>
          <Fact label={copy.credentialSource}>
            {credentialSourceLabel(status.credential_source, locale)}
          </Fact>
          <Fact label={copy.keyVersion}>
            {status.key_version != null
              ? interpolate(copy.keyVersionValue, { version: status.key_version })
              : "—"}
          </Fact>
          <Fact label={copy.testMode}>{testModeLabel(status.test_send_mode, locale)}</Fact>
          <Fact label={copy.lastRotated}>
            {status.rotated_at ? (
              <>
                <bdi dir="ltr">
                  {formatDateTime(status.rotated_at, { locale: dateLocale, timeZone })}
                </bdi>
                {status.rotated_by_name && (
                  <span className="mt-0.5 block text-[11px] font-normal text-[var(--fd-ink-muted)]">
                    {interpolate(copy.rotatedBy, { name: status.rotated_by_name })}
                  </span>
                )}
              </>
            ) : (
              "—"
            )}
          </Fact>
          <Fact label={copy.liveSend}>
            <span
              className={
                liveBlocked ? "text-[var(--fd-amber-text)]" : "text-[var(--fd-green-text)]"
              }
            >
              {liveBlocked ? copy.blocked : copy.available}
            </span>
          </Fact>
        </dl>

        <div
          className={`relative overflow-hidden rounded-[var(--fd-radius-control)] py-2.5 pe-3 ps-4 ${
            liveBlocked
              ? "bg-[var(--fd-amber-soft)] text-[var(--fd-amber-text)]"
              : "bg-[var(--fd-green-soft)] text-[var(--fd-green-text)]"
          }`}
        >
          <span
            aria-hidden
            className={`absolute inset-y-0 start-0 w-[3px] ${
              liveBlocked ? "bg-[var(--fd-amber)]" : "bg-[var(--fd-green)]"
            }`}
          />
          <div className="flex items-start gap-2">
            {liveBlocked ? (
              <Lock size={15} className="mt-0.5 shrink-0" aria-hidden />
            ) : (
              <ShieldCheck size={15} className="mt-0.5 shrink-0" aria-hidden />
            )}
            <div className="min-w-0">
              <p className="text-[12px] font-semibold">
                {liveBlocked ? copy.liveBlockedTitle : copy.liveAvailableTitle}
              </p>
              <p className="mt-0.5 text-[11px] leading-5">
                {liveBlocked ? copy.liveBlockedBody : copy.liveAvailableBody}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--fd-line)] px-5 py-3">
        <p className="text-[11px] leading-5 text-[var(--fd-ink-subtle)]">{copy.revokeHint}</p>
        <button
          type="button"
          onClick={onRevoke}
          disabled={!status.configured || revokeBusy}
          className="fd-btn fd-btn-ghost h-11 text-[var(--fd-red-text)] hover:bg-[var(--fd-red-soft)]"
          title={status.configured ? copy.revokeActionTitle : copy.revokeUnavailableTitle}
        >
          <Trash size={15} aria-hidden />
          {copy.revokeButton}
        </button>
      </div>
    </section>
  );
}
