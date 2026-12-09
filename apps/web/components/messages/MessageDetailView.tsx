"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, Lock, MessageSquare, RefreshCw } from "lucide-react";
import {
  ApiError,
  api,
  apiErrorMessage,
  formatDateTime,
  type MessageDetail,
} from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { useDateLocale, useSession } from "@/lib/session";
import {
  useMessagesCopy,
  type MessagesCopy,
} from "@/lib/copy/messages";
import { Protected } from "@/components/Protected";
import { EmptyState } from "@/components/EmptyState";
import { HistoryNotice } from "@/components/messages/HistoryNotice";
import { MessageStatusPill } from "@/components/messages/MessageStatusPill";
import { MessageBodyCard } from "@/components/messages/MessageBodyCard";
import { MessageDestinationCard } from "@/components/messages/MessageDestinationCard";
import { MessageStatusCard } from "@/components/messages/MessageStatusCard";
import { ProviderReferences } from "@/components/messages/ProviderReferences";
import { AttemptsCard } from "@/components/messages/AttemptsCard";
import { RedactedPayload } from "@/components/messages/RedactedPayload";
import { formatMessageMoney } from "@/components/messages/message-format";

function absenceCopy(copy: MessagesCopy, status: string): string | null {
  switch (status) {
    case "failed":
      return copy.absenceFailed;
    case "unknown":
      return copy.absenceUnknown;
    case "provider_accepted":
    case "queued_by_provider":
      return copy.absenceAccepted;
    case "delivered":
      return copy.absenceDelivered;
    case "pending":
      return copy.absencePending;
    case "cancelled":
      return copy.absenceCancelled;
    default:
      return null;
  }
}

export function MessageDetailView({ messageId }: { messageId: string }) {
  return (
    <Protected active="/messages">
      <MessageDetailContent messageId={messageId} />
    </Protected>
  );
}

function MessageDetailContent({ messageId }: { messageId: string }) {
  const copy = useMessagesCopy();
  const { locale } = useI18n();
  const dateLocale = useDateLocale();
  const { settings } = useSession();
  const [message, setMessage] = useState<MessageDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [forbidden, setForbidden] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const formatted = useCallback(
    (value: string | null) =>
      value
        ? formatDateTime(value, { locale: dateLocale, timeZone: settings?.timezone })
        : "—",
    [dateLocale, settings?.timezone],
  );

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    setSessionExpired(false);
    setNotFound(false);
    setForbidden(false);

    api
      .getMessage(messageId)
      .then((data) => {
        if (mounted) setMessage(data);
      })
      .catch((err: unknown) => {
        if (!mounted) return;
        if (err instanceof ApiError && err.status === 404) {
          setNotFound(true);
        } else if (err instanceof ApiError && err.status === 403) {
          setForbidden(true);
        } else if (err instanceof ApiError && err.status === 401) {
          setSessionExpired(true);
        } else {
          setError(err);
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [messageId, reloadKey]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  if (notFound) {
    return (
      <div className="fd-card">
        <EmptyState
          icon={MessageSquare}
          title={copy.notFoundTitle}
          description={copy.notFoundDescription}
          action={
            <Link href="/messages" className="fd-btn fd-btn-secondary h-11">
              {copy.backToLog}
            </Link>
          }
        />
      </div>
    );
  }

  if (forbidden) {
    return (
      <div className="fd-card">
        <EmptyState
          icon={Lock}
          title={copy.forbiddenMessageTitle}
          description={copy.forbiddenMessageDescription}
          action={
            <Link href="/messages" className="fd-btn fd-btn-secondary h-11">
              {copy.backToLog}
            </Link>
          }
        />
      </div>
    );
  }

  if (loading && !message) {
    return (
      <div className="max-w-[1080px] space-y-4" aria-busy="true">
        <div className="fd-skeleton h-7 w-56" />
        <div className="fd-skeleton h-9 w-2/5" />
        <div className="fd-skeleton h-11 w-full" />
        <div className="fd-skeleton h-40 w-full" />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="fd-skeleton h-56" />
          <div className="fd-skeleton h-56" />
        </div>
      </div>
    );
  }

  if (!message) {
    const errorText = sessionExpired
      ? copy.sessionExpired
      : apiErrorMessage(error, locale, {
          ar: copy.loadMessageFailed,
          en: copy.loadMessageFailed,
        });
    return (
      <div
        role="alert"
        className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--fd-radius-control)] bg-[var(--fd-red-soft)] px-4 py-3 text-[12px] text-[var(--fd-red-text)]"
      >
        <span>{errorText}</span>
        <button
          type="button"
          onClick={reload}
          className="fd-btn fd-btn-secondary h-11 px-3 text-[12px]"
        >
          <RefreshCw size={14} aria-hidden />
          {copy.retry}
        </button>
      </div>
    );
  }

  const absence = absenceCopy(copy, message.internal_status);
  const [headingBefore, headingAfter] = copy.headingTo.split("{name}");

  return (
    <div className="max-w-[1080px]">
      <nav aria-label={copy.breadcrumbAria} className="mb-3">
        <ol className="flex flex-wrap items-center gap-1 text-[12px] text-[var(--fd-ink-muted)]">
          <li>
            <Link href="/messages" className="hover:text-[var(--fd-ink)] hover:underline">
              {copy.title}
            </Link>
          </li>
          <li aria-hidden>
            <ChevronLeft size={14} className="rtl:rotate-180" />
          </li>
          <li aria-current="page" className="min-w-0 text-[var(--fd-ink)]">
            {copy.messageDetails}
          </li>
        </ol>
      </nav>

      <div className="mb-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1
            tabIndex={-1}
            className="text-[30px] font-bold leading-tight text-[var(--fd-ink)] focus:outline-none"
          >
            {headingBefore}
            <bdi dir="auto">{message.guardian_name || copy.recipientFallback}</bdi>
            {headingAfter ?? ""}
          </h1>
          <MessageStatusPill status={message.internal_status} />
        </div>
        <p className="mt-1 text-[14px] text-[var(--fd-ink-muted)]">
          {copy.campaignPrefix}{" "}
          <Link
            href={`/campaigns/${message.campaign_id}`}
            className="hover:text-[var(--fd-ink)] hover:underline"
          >
            <bdi dir="auto">{message.campaign_name}</bdi>
          </Link>
          {" · "}
          <bdi dir="ltr" className="tabular-nums">
            {formatMessageMoney(message.amount, message.currency)}
          </bdi>
          {" · "}
          <bdi dir="ltr" lang="en">
            {message.channel === "sms" ? "SMS" : message.channel || "—"}
          </bdi>
        </p>
        <p className="mt-1 text-[12px] text-[var(--fd-ink-subtle)]">
          {copy.createdPrefix} <bdi dir="ltr">{formatted(message.created_at)}</bdi>
          {" · "}
          {copy.updatedPrefix} <bdi dir="ltr">{formatted(message.updated_at)}</bdi>
        </p>
      </div>

      <HistoryNotice className="mb-4" />

      {(error !== null || sessionExpired) && (
        <div
          role="alert"
          className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--fd-radius-control)] bg-[var(--fd-red-soft)] px-4 py-3 text-[12px] text-[var(--fd-red-text)]"
        >
          <span>
            {sessionExpired
              ? copy.sessionExpired
              : apiErrorMessage(error, locale, {
                  ar: copy.loadMessageFailed,
                  en: copy.loadMessageFailed,
                })}
          </span>
          <button
            type="button"
            onClick={reload}
            className="fd-btn fd-btn-secondary h-11 px-3 text-[12px]"
          >
            {copy.retry}
          </button>
        </div>
      )}

      <div className="space-y-4">
        <MessageBodyCard body={message.message_body_snapshot} />

        <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <MessageDestinationCard message={message} />
          <MessageStatusCard message={message} formatted={formatted} />
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <ProviderReferences message={message} />
          <AttemptsCard message={message} formatted={formatted} />
        </div>

        <RedactedPayload payload={message.provider_payload_redacted} />
      </div>

      {absence && (
        <p className="mt-4 text-[12.5px] leading-6 text-[var(--fd-ink-muted)]">{absence}</p>
      )}

      <div className="mt-6">
        <Link href="/messages" className="fd-btn fd-btn-secondary h-11">
          {copy.backToLog}
        </Link>
      </div>
    </div>
  );
}
