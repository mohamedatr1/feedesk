"use client";

import { useState } from "react";
import { FlaskConical, Info, Send } from "lucide-react";
import { api, apiErrorMessage, formatDateTime } from "@/lib/api";
import type { MessagingProviderStatus, MessagingTestSendResult } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { useSettingsCopy } from "@/lib/copy/settings";
import { useDateLocale } from "@/lib/session";
import { StatusPill } from "@/components/StatusPill";
import {
  isDryRunMode,
  isE164,
  outcomeLabel,
  outcomeTone,
  testModeLabel,
} from "./provider-format";

type FieldErrors = { recipient?: string; message?: string };

function ResultRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <dt className="text-[11px] text-[var(--fd-ink-subtle)]">{label}</dt>
      <dd className="min-w-0 text-[12px] font-medium text-[var(--fd-ink)]">{children}</dd>
    </div>
  );
}

export function TestSendForm({
  status,
  timeZone,
}: {
  status: MessagingProviderStatus;
  timeZone?: string | null;
}) {
  const { locale } = useI18n();
  const copy = useSettingsCopy();
  const dateLocale = useDateLocale();
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [requestError, setRequestError] = useState<string | null>(null);
  const [result, setResult] = useState<MessagingTestSendResult | null>(null);
  const [busy, setBusy] = useState(false);

  const dryRun = isDryRunMode(status.test_send_mode);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    const trimmedRecipient = recipient.trim();
    const trimmedMessage = message.trim();
    const errors: FieldErrors = {};
    if (!trimmedRecipient) {
      errors.recipient = copy.recipientRequired;
    } else if (!isE164(trimmedRecipient)) {
      errors.recipient = copy.recipientInvalid;
    }
    if (!trimmedMessage) errors.message = copy.messageRequired;
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setRequestError(null);
      return;
    }

    setBusy(true);
    setFieldErrors({});
    setRequestError(null);
    setResult(null);
    try {
      const data = await api.testSendMessage({
        recipient: trimmedRecipient,
        message: trimmedMessage,
      });
      setResult(data);
    } catch (err) {
      setRequestError(
        apiErrorMessage(err, locale, { ar: copy.testSendError, en: copy.testSendError }),
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="fd-card fd-card-pad" aria-labelledby="provider-test-title">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2">
          <Send size={16} className="mt-0.5 shrink-0 text-[var(--fd-brand)]" aria-hidden />
          <div className="min-w-0">
            <h3 id="provider-test-title" className="text-sm font-semibold text-[var(--fd-ink)]">
              {copy.testTitle}
            </h3>
            <p className="mt-0.5 text-[11px] leading-5 text-[var(--fd-ink-muted)]">
              {copy.testSubtitle}
            </p>
          </div>
        </div>
        <span className="fd-pill fd-pill-amber">
          <FlaskConical size={12} aria-hidden />
          {dryRun ? copy.dryRunPill : testModeLabel(status.test_send_mode, locale)}
        </span>
      </div>

      <p className="mt-4 flex items-start gap-2 rounded-[var(--fd-radius-control)] bg-[var(--fd-surface-alt)] px-3 py-2 text-[11px] leading-5 text-[var(--fd-ink-muted)]">
        <Info size={14} className="mt-0.5 shrink-0" aria-hidden />
        <span>{copy.testNotice}</span>
      </p>

      <form onSubmit={onSubmit} className="mt-4 space-y-4" noValidate>
        <div>
          <label htmlFor="test_recipient" className="fd-label">
            {copy.recipientLabel}
          </label>
          <input
            id="test_recipient"
            type="tel"
            inputMode="tel"
            className="fd-input h-11 text-left"
            dir="ltr"
            value={recipient}
            onChange={(event) => {
              setRecipient(event.target.value);
              if (fieldErrors.recipient) {
                setFieldErrors((prev) => ({ ...prev, recipient: undefined }));
              }
            }}
            placeholder="+9639XXXXXXXX"
            autoComplete="off"
            spellCheck={false}
            disabled={busy}
            aria-invalid={fieldErrors.recipient ? true : undefined}
            aria-describedby={
              fieldErrors.recipient ? "test_recipient_error" : "test_recipient_hint"
            }
            required
          />
          {fieldErrors.recipient ? (
            <p id="test_recipient_error" className="mt-1 text-[11px] text-[var(--fd-red-text)]">
              {fieldErrors.recipient}
            </p>
          ) : (
            <p id="test_recipient_hint" className="mt-1 text-[11px] text-[var(--fd-ink-subtle)]">
              {copy.recipientHint}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="test_message" className="fd-label">
            {copy.messageLabel}
          </label>
          <textarea
            id="test_message"
            className="fd-input h-auto min-h-[88px] py-2 leading-6"
            dir="auto"
            rows={3}
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              if (fieldErrors.message) {
                setFieldErrors((prev) => ({ ...prev, message: undefined }));
              }
            }}
            placeholder={copy.messagePlaceholder}
            disabled={busy}
            aria-invalid={fieldErrors.message ? true : undefined}
            aria-describedby={fieldErrors.message ? "test_message_error" : undefined}
            required
          />
          {fieldErrors.message && (
            <p id="test_message_error" className="mt-1 text-[11px] text-[var(--fd-red-text)]">
              {fieldErrors.message}
            </p>
          )}
        </div>

        {requestError && (
          <p
            role="alert"
            className="rounded-[var(--fd-radius-control)] bg-[var(--fd-red-soft)] px-3 py-2 text-[12px] leading-5 text-[var(--fd-red-text)]"
          >
            {requestError}
          </p>
        )}

        <button type="submit" className="fd-btn fd-btn-primary h-11 w-full" disabled={busy}>
          <Send size={15} aria-hidden />
          {busy ? copy.sendingTest : copy.testSendButton}
        </button>
      </form>

      {result && (
        <div
          role="status"
          aria-live="polite"
          className="mt-4 rounded-[var(--fd-radius-control)] border border-[var(--fd-line)] bg-[var(--fd-surface-alt)] px-3 py-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <StatusPill tone={outcomeTone(result.outcome)}>
              {outcomeLabel(result.outcome, locale)}
            </StatusPill>
            {result.dry_run && (
              <span className="fd-pill fd-pill-amber">
                <FlaskConical size={12} aria-hidden />
                {copy.simulatedNotice}
              </span>
            )}
          </div>

          <dl className="mt-3 space-y-1.5">
            <ResultRow label={copy.resultRecipient}>
              {result.recipient_masked ? (
                <bdi dir="ltr">{result.recipient_masked}</bdi>
              ) : (
                "—"
              )}
            </ResultRow>
            <ResultRow label={copy.resultProviderStatus}>
              {result.provider_status ? <bdi dir="auto">{result.provider_status}</bdi> : "—"}
            </ResultRow>
            <ResultRow label={copy.resultMessageId}>
              {result.provider_message_id ? (
                <bdi dir="ltr" className="break-all font-mono text-[11px]">
                  {result.provider_message_id}
                </bdi>
              ) : (
                "—"
              )}
            </ResultRow>
            <ResultRow label={copy.resultTime}>
              {result.sent_at ? (
                <bdi dir="ltr">
                  {formatDateTime(result.sent_at, { locale: dateLocale, timeZone })}
                </bdi>
              ) : (
                "—"
              )}
            </ResultRow>
          </dl>

          {(result.error_code || result.error_summary) && (
            <div className="mt-3 rounded-[var(--fd-radius-control)] bg-[var(--fd-red-soft)] px-3 py-2 text-[11px] leading-5 text-[var(--fd-red-text)]">
              {result.error_code && (
                <p className="font-mono" dir="ltr">
                  {result.error_code}
                </p>
              )}
              {result.error_summary && (
                <p className="mt-0.5" dir="auto">
                  {result.error_summary}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
