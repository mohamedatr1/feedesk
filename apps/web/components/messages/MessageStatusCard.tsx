"use client";

import { type MessageDetail } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { useMessagesCopy } from "@/lib/copy/messages";
import { MessageStatusPill } from "@/components/messages/MessageStatusPill";
import {
  TONE_BORDER,
  messageStatusExplainer,
  messageStatusMeta,
} from "@/components/messages/message-format";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--fd-line)] py-2 last:border-b-0">
      <dt className="text-[12px] text-[var(--fd-ink-subtle)]">{label}</dt>
      <dd className="min-w-0 text-[13px] text-[var(--fd-ink)]">{children}</dd>
    </div>
  );
}

export function MessageStatusCard({
  message,
  formatted,
}: {
  message: MessageDetail;
  formatted: (value: string | null) => string;
}) {
  const copy = useMessagesCopy();
  const { locale } = useI18n();
  const meta = messageStatusMeta(message.internal_status, locale);
  const tone = meta?.tone ?? "neutral";
  const explainer = messageStatusExplainer(message, formatted, locale);

  return (
    <section className="fd-card fd-card-pad" aria-labelledby="message-status-title">
      <h2 id="message-status-title" className="text-[15px] font-bold text-[var(--fd-ink)]">
        {copy.statusTitle}
      </h2>
      <dl className="mt-2">
        <Row label={copy.internalStatus}>
          <span className="inline-flex flex-wrap items-center gap-2">
            <MessageStatusPill status={message.internal_status} />
            {!meta && (
              <bdi dir="ltr" lang="en" className="text-[10px] text-[var(--fd-ink-subtle)]">
                {message.internal_status}
              </bdi>
            )}
          </span>
        </Row>
        <Row label={copy.submittedAt}>
          {message.submitted_at ? (
            <bdi dir="ltr" className="whitespace-nowrap tabular-nums">
              {formatted(message.submitted_at)}
            </bdi>
          ) : (
            <span className="text-[var(--fd-ink-muted)]">{copy.notSubmittedYet}</span>
          )}
        </Row>
        <Row label={copy.deliveryConfirmation}>
          {message.delivered_at ? (
            <bdi dir="ltr" className="whitespace-nowrap tabular-nums">
              {formatted(message.delivered_at)}
            </bdi>
          ) : (
            <span className="text-[var(--fd-ink-muted)]">{copy.noDeliveryConfirmation}</span>
          )}
        </Row>
        <Row label={copy.providerStatus}>
          {message.provider_status ? (
            <bdi dir="ltr" lang="en" className="break-all font-mono text-[11px]">
              {message.provider_status}
            </bdi>
          ) : (
            "—"
          )}
        </Row>
        <Row label={copy.lastError}>
          {message.last_error_summary || message.last_error_code ? (
            <>
              <span>{message.last_error_summary ?? "—"}</span>
              {message.last_error_code && (
                <bdi
                  dir="ltr"
                  lang="en"
                  className="mt-0.5 block break-all font-mono text-[10px] text-[var(--fd-ink-subtle)]"
                >
                  {message.last_error_code}
                </bdi>
              )}
            </>
          ) : (
            <span className="text-[var(--fd-ink-muted)]">{copy.noRecordedError}</span>
          )}
        </Row>
      </dl>

      <p
        className={`mt-3 border-s-[3px] ps-3 text-[12.5px] leading-6 text-[var(--fd-ink-muted)] ${TONE_BORDER[tone]}`}
        hidden={!explainer}
      >
        {explainer}
      </p>
    </section>
  );
}
