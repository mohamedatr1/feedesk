"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  AlarmClock,
  CircleAlert,
  CircleHelp,
  Clock,
  Loader,
  Lock,
  Radio,
  RefreshCw,
  RotateCcw,
  Scale,
  TimerOff,
  TriangleAlert,
} from "lucide-react";
import {
  ApiError,
  api,
  apiErrorMessage,
  formatDateTime,
  formatNumber,
  type MessagingOpsIssueItem,
  type MessagingOpsJobItem,
  type MessagingOpsSummary,
  type Paginated,
} from "@/lib/api";
import { interpolate, useI18n } from "@/lib/i18n";
import { useDateLocale, useSession } from "@/lib/session";
import { useOperationsCopy } from "@/lib/copy/operations";
import { Protected } from "@/components/Protected";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { HistoryNotice } from "@/components/messages/HistoryNotice";
import { messagesHref } from "@/components/messages/message-format";
import { OpsAlert } from "@/components/operations/OpsAlert";
import { OpsStatCard } from "@/components/operations/OpsStatCard";
import { OpsProviderStrip } from "@/components/operations/OpsProviderStrip";
import { OpsJobsTable } from "@/components/operations/OpsJobsTable";
import { OpsIssuesPanel } from "@/components/operations/OpsIssuesPanel";
import { jobStatusLabel, lastPage } from "@/components/operations/ops-format";

const JOBS_PAGE_SIZE = 8;
const ISSUES_PAGE_SIZE = 5;

type JobErrors = { due: unknown | null; stale: unknown | null };
type IssueErrors = { unknown: unknown | null; failed: unknown | null };

/** Copy that changes with the count, never a fabricated zero-state sentence. */
function tally(count: number, zero: string, some: string): string {
  return count > 0 ? some : zero;
}

function StatSkeletonGrid({ count, className }: { count: number; className: string }) {
  // The live status line already announces loading; the blocks are decoration.
  return (
    <div className={className} aria-hidden>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="fd-skeleton h-[136px]" />
      ))}
    </div>
  );
}

export function OperationsView() {
  return (
    <Protected active="/operations" requireAdmin>
      <OperationsContent />
    </Protected>
  );
}

function OperationsContent() {
  const copy = useOperationsCopy();
  const { locale } = useI18n();
  const dateLocale = useDateLocale();
  const { settings } = useSession();

  const [summary, setSummary] = useState<MessagingOpsSummary | null>(null);
  const [summaryError, setSummaryError] = useState<unknown | null>(null);

  const [due, setDue] = useState<Paginated<MessagingOpsJobItem> | null>(null);
  const [stale, setStale] = useState<Paginated<MessagingOpsJobItem> | null>(null);
  const [duePage, setDuePage] = useState(1);
  const [stalePage, setStalePage] = useState(1);
  const [jobErrors, setJobErrors] = useState<JobErrors>({ due: null, stale: null });

  const [unknownIssues, setUnknownIssues] =
    useState<Paginated<MessagingOpsIssueItem> | null>(null);
  const [failedIssues, setFailedIssues] =
    useState<Paginated<MessagingOpsIssueItem> | null>(null);
  const [unknownPage, setUnknownPage] = useState(1);
  const [failedPage, setFailedPage] = useState(1);
  const [issueErrors, setIssueErrors] = useState<IssueErrors>({
    unknown: null,
    failed: null,
  });

  const [loadingSummary, setLoadingSummary] = useState(true);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [loadingIssues, setLoadingIssues] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);
  const [refreshedAt, setRefreshedAt] = useState<string | null>(null);
  const [forbidden, setForbidden] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);

  const formatted = useCallback(
    (value: string | null) =>
      value
        ? formatDateTime(value, { locale: dateLocale, timeZone: settings?.timezone })
        : "—",
    [dateLocale, settings?.timezone],
  );

  /** Renders a `{time}` placeholder with the timestamp isolated LTR. */
  const withTime = useCallback(
    (template: string, time: string): ReactNode => {
      const [before, after] = template.split("{time}");
      return (
        <>
          {before}
          <bdi dir="ltr" className="tabular-nums">
            {time}
          </bdi>
          {after ?? ""}
        </>
      );
    },
    [],
  );

  const errorText = useCallback(
    (error: unknown | null, fallback: string) =>
      error === null
        ? null
        : apiErrorMessage(error, locale, { ar: fallback, en: fallback }),
    [locale],
  );

  /**
   * 401/403 are page-level states; everything else is a section message.
   * Returns null when the caller should not render a local error.
   */
  function readError(err: unknown): unknown | null {
    if (err instanceof ApiError && err.status === 401) {
      setSessionExpired(true);
      return null;
    }
    if (err instanceof ApiError && err.status === 403) {
      setForbidden(true);
      return null;
    }
    return err ?? new Error("unknown");
  }

  useEffect(() => {
    let mounted = true;
    setLoadingSummary(true);
    setSummaryError(null);

    api
      .getMessagingOpsSummary()
      .then((data) => {
        if (!mounted) return;
        setSummary(data);
        if (reloadKey > 0) {
          setRefreshedAt(
            formatDateTime(new Date().toISOString(), {
              locale: dateLocale,
              timeZone: settings?.timezone,
            }),
          );
        }
      })
      .catch((err: unknown) => {
        if (!mounted) return;
        const message = readError(err);
        if (message) setSummaryError(message);
      })
      .finally(() => {
        if (mounted) setLoadingSummary(false);
      });

    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey]);

  useEffect(() => {
    let mounted = true;
    setLoadingJobs(true);
    setJobErrors({ due: null, stale: null });

    Promise.allSettled([
      api.listMessagingOpsJobs({ due_only: true, page: duePage, page_size: JOBS_PAGE_SIZE }),
      api.listMessagingOpsJobs({ stale_only: true, page: stalePage, page_size: JOBS_PAGE_SIZE }),
    ]).then(([dueResult, staleResult]) => {
      if (!mounted) return;
      const nextErrors: JobErrors = { due: null, stale: null };

      if (dueResult.status === "fulfilled") {
        setDue(dueResult.value);
      } else {
        nextErrors.due = readError(dueResult.reason);
      }

      if (staleResult.status === "fulfilled") {
        setStale(staleResult.value);
      } else {
        nextErrors.stale = readError(staleResult.reason);
      }

      setJobErrors(nextErrors);
      setLoadingJobs(false);
    });

    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey, duePage, stalePage]);

  useEffect(() => {
    let mounted = true;
    setLoadingIssues(true);
    setIssueErrors({ unknown: null, failed: null });

    Promise.allSettled([
      api.listMessagingOpsIssues({
        kind: "unknown",
        page: unknownPage,
        page_size: ISSUES_PAGE_SIZE,
      }),
      api.listMessagingOpsIssues({
        kind: "failed",
        page: failedPage,
        page_size: ISSUES_PAGE_SIZE,
      }),
    ]).then(([unknownResult, failedResult]) => {
      if (!mounted) return;
      const nextErrors: IssueErrors = { unknown: null, failed: null };

      if (unknownResult.status === "fulfilled") {
        setUnknownIssues(unknownResult.value);
      } else {
        nextErrors.unknown = readError(unknownResult.reason);
      }

      if (failedResult.status === "fulfilled") {
        setFailedIssues(failedResult.value);
      } else {
        nextErrors.failed = readError(failedResult.reason);
      }

      setIssueErrors(nextErrors);
      setLoadingIssues(false);
    });

    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey, unknownPage, failedPage]);

  // A page that shrank after a refresh clamps instead of showing a false empty.
  useEffect(() => {
    if (due && duePage > 1 && due.items.length === 0 && due.total > 0) {
      setDuePage(lastPage(due.total, JOBS_PAGE_SIZE));
    }
    if (stale && stalePage > 1 && stale.items.length === 0 && stale.total > 0) {
      setStalePage(lastPage(stale.total, JOBS_PAGE_SIZE));
    }
    if (
      unknownIssues &&
      unknownPage > 1 &&
      unknownIssues.items.length === 0 &&
      unknownIssues.total > 0
    ) {
      setUnknownPage(lastPage(unknownIssues.total, ISSUES_PAGE_SIZE));
    }
    if (
      failedIssues &&
      failedPage > 1 &&
      failedIssues.items.length === 0 &&
      failedIssues.total > 0
    ) {
      setFailedPage(lastPage(failedIssues.total, ISSUES_PAGE_SIZE));
    }
  }, [due, stale, unknownIssues, failedIssues, duePage, stalePage, unknownPage, failedPage]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  const busy = loadingSummary || loadingJobs || loadingIssues;
  const queue = summary?.queue ?? null;
  const messages = summary?.messages ?? null;
  const events = summary?.provider_events ?? null;
  const now = summary?.generated_at ?? null;
  const jobStatusEntries = queue ? Object.entries(queue.by_job_status ?? {}) : [];

  if (forbidden) {
    return (
      <>
        <PageHeader title={copy.title} subtitle={copy.subtitle} />
        <div className="fd-card">
          <EmptyState
            icon={Lock}
            title={copy.forbiddenTitle}
            description={copy.forbiddenDescription}
            action={
              <Link href="/" className="fd-btn fd-btn-secondary h-11">
                {copy.backToHome}
              </Link>
            }
          />
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title={copy.title}
        subtitle={copy.subtitleLive}
        action={
          <button
            type="button"
            onClick={reload}
            disabled={busy}
            className="fd-btn fd-btn-secondary h-11"
          >
            <RefreshCw size={15} className={busy ? "animate-spin" : ""} aria-hidden />
            {copy.refresh}
          </button>
        }
      />

      <p role="status" className="mb-4 min-h-[18px] text-[12px] text-[var(--fd-ink-muted)]">
        {busy
          ? copy.updating
          : summary
            ? (
                <>
                  {withTime(copy.serverDataAt, formatted(summary.generated_at))}
                  {refreshedAt && (
                    <>
                      {" · "}
                      {withTime(copy.screenRefreshed, refreshedAt)}
                    </>
                  )}
                </>
              )
            : "—"}
      </p>

      {sessionExpired && (
        <div
          role="alert"
          className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--fd-radius-control)] bg-[var(--fd-red-soft)] px-4 py-3 text-[12px] text-[var(--fd-red-text)]"
        >
          <span>{copy.sessionExpired}</span>
          <Link href="/login?reason=expired" className="fd-btn fd-btn-secondary h-11 px-3 text-[12px]">
            {copy.signIn}
          </Link>
        </div>
      )}

      {summaryError !== null && (
        <OpsAlert className="mb-4" onRetry={reload}>
          {errorText(summaryError, copy.summaryLoadFailed) ?? copy.summaryLoadFailed}
        </OpsAlert>
      )}

      <div className="mb-5 space-y-2">
        <HistoryNotice />
        <p className="px-1 text-[12px] leading-6 text-[var(--fd-ink-muted)]">
          {copy.privacyNote}
        </p>
      </div>

      {summary ? (
        <OpsProviderStrip provider={summary.provider} />
      ) : loadingSummary ? (
        <div className="fd-skeleton mb-5 h-[118px]" aria-hidden />
      ) : null}

      <section className="mb-6" aria-labelledby="ops-queue-title">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="ops-queue-title" className="text-[15px] font-bold text-[var(--fd-ink)]">
              {copy.queueTitle}
            </h2>
            <p className="mt-0.5 text-[12px] text-[var(--fd-ink-muted)]">
              {copy.queueSubtitle}
            </p>
          </div>
          {queue && (
            <p className="text-[11px] text-[var(--fd-ink-subtle)]">
              {withTime(
                copy.oldestPending,
                queue.oldest_pending_at ? formatted(queue.oldest_pending_at) : copy.nothing,
              )}
              {" · "}
              {withTime(
                copy.nextAttempt,
                queue.next_attempt_at ? formatted(queue.next_attempt_at) : copy.nothing,
              )}
            </p>
          )}
        </div>

        {!queue && loadingSummary ? (
          <StatSkeletonGrid
            count={5}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          />
        ) : queue ? (
          <>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              <OpsStatCard
                label={copy.pendingLabel}
                value={formatNumber(queue.pending)}
                hint={tally(queue.pending, copy.pendingHintNone, copy.pendingHintSome)}
                icon={Clock}
                tone="neutral"
              />
              <OpsStatCard
                label={copy.claimedLabel}
                value={formatNumber(queue.claimed)}
                hint={tally(queue.claimed, copy.claimedHintNone, copy.claimedHintSome)}
                icon={Loader}
                tone={queue.claimed > 0 ? "amber" : "neutral"}
              />
              <OpsStatCard
                label={copy.retryLabel}
                value={formatNumber(queue.retry)}
                hint={tally(queue.retry, copy.retryHintNone, copy.retryHintSome)}
                icon={RotateCcw}
                tone={queue.retry > 0 ? "amber" : "neutral"}
              />
              <OpsStatCard
                label={copy.dueNowLabel}
                value={formatNumber(queue.due_now)}
                hint={tally(queue.due_now, copy.dueNowHintNone, copy.dueNowHintSome)}
                icon={AlarmClock}
                tone={queue.due_now > 0 ? "amber" : "neutral"}
              />
              <OpsStatCard
                label={copy.staleLabel}
                value={formatNumber(queue.stale_claims)}
                hint={tally(queue.stale_claims, copy.staleHintNone, copy.staleHintSome)}
                icon={TimerOff}
                tone={queue.stale_claims > 0 ? "red" : "neutral"}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[var(--fd-radius-control)] border border-[var(--fd-line)] bg-[var(--fd-surface)] px-4 py-3 text-[11.5px] text-[var(--fd-ink-muted)]">
              <span>
                {copy.campaignsSending.split("{count}")[0]}
                <bdi dir="ltr" className="tabular-nums font-medium text-[var(--fd-ink)]">
                  {formatNumber(summary?.campaigns.sending ?? 0)}
                </bdi>
                {copy.campaignsSending.split("{count}")[1] ?? ""}
              </span>
              {jobStatusEntries.length > 0 && (
                <span className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[var(--fd-ink-subtle)]">
                    {copy.jobStatusDistribution}
                  </span>
                  {jobStatusEntries.map(([status, count]) => (
                    <span key={status} className="fd-pill fd-pill-neutral">
                      <bdi dir="auto">{jobStatusLabel(status, locale)}</bdi>
                      <bdi dir="ltr" className="tabular-nums">
                        {formatNumber(count)}
                      </bdi>
                    </span>
                  ))}
                </span>
              )}
            </div>
          </>
        ) : null}
      </section>

      <section className="mb-6" aria-labelledby="ops-outcomes-title">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="ops-outcomes-title" className="text-[15px] font-bold text-[var(--fd-ink)]">
              {copy.outcomesTitle}
            </h2>
            <p className="mt-0.5 text-[12px] text-[var(--fd-ink-muted)]">
              {copy.outcomesSubtitle}
            </p>
          </div>
          {messages && (
            <p className="text-[11px] text-[var(--fd-ink-subtle)]">
              {copy.totalMessages.split("{count}")[0]}
              <bdi dir="ltr" className="tabular-nums">
                {formatNumber(messages.total)}
              </bdi>
              {copy.totalMessages.split("{count}")[1] ?? ""}
            </p>
          )}
        </div>

        {!messages && loadingSummary ? (
          <StatSkeletonGrid
            count={4}
            className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
          />
        ) : messages ? (
          <>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <OpsStatCard
                label={copy.failedLabel}
                value={formatNumber(messages.failed)}
                hint={tally(messages.failed, copy.failedHintNone, copy.failedHintSome)}
                icon={CircleAlert}
                tone={messages.failed > 0 ? "red" : "neutral"}
                href={messagesHref({ status: "failed" })}
                linkLabel={copy.viewInLog}
              />
              <OpsStatCard
                label={copy.unknownLabel}
                value={formatNumber(messages.unknown)}
                hint={tally(messages.unknown, copy.unknownHintNone, copy.unknownHintSome)}
                icon={CircleHelp}
                tone={messages.unknown > 0 ? "amber" : "neutral"}
                href={messagesHref({ status: "unknown" })}
                linkLabel={copy.viewInLog}
              />
              <OpsStatCard
                label={copy.reconciliationLabel}
                value={formatNumber(messages.reconciliation_required)}
                hint={tally(
                  messages.reconciliation_required,
                  copy.reconciliationHintNone,
                  copy.reconciliationHintSome,
                )}
                icon={Scale}
                tone={messages.reconciliation_required > 0 ? "amber" : "neutral"}
              />
              <OpsStatCard
                label={copy.providerEventsLabel}
                value={formatNumber(events?.unprocessed ?? 0)}
                hint={
                  events?.last_received_at
                    ? interpolate(copy.lastProviderEvent, {
                        time: formatted(events.last_received_at),
                      })
                    : copy.noProviderEvent
                }
                icon={Radio}
                tone={(events?.unprocessed ?? 0) > 0 ? "amber" : "neutral"}
              />
            </div>

            <div className="mt-3 flex items-start gap-2 rounded-[var(--fd-radius-control)] bg-[var(--fd-amber-soft)] px-4 py-3 text-[12.5px] leading-6 text-[var(--fd-amber-text)]">
              <TriangleAlert size={16} className="mt-0.5 shrink-0" aria-hidden />
              <p>
                <span className="font-semibold">{copy.unknownWarningStrong}</span>
                {copy.unknownWarningBody}
              </p>
            </div>
          </>
        ) : null}
      </section>

      <OpsJobsTable
        id="ops-jobs-due"
        title={copy.jobsDueTitle}
        description={copy.jobsDueDescription}
        jobs={due?.items ?? null}
        total={due?.total ?? 0}
        page={duePage}
        pageSize={JOBS_PAGE_SIZE}
        onPage={setDuePage}
        loading={loadingJobs}
        error={errorText(jobErrors.due, copy.dueLoadFailed)}
        onRetry={reload}
        variant="due"
        now={now}
        formatted={formatted}
        emptyTitle={copy.jobsDueEmptyTitle}
        emptyDescription={copy.jobsDueEmptyDescription}
      />

      <OpsJobsTable
        id="ops-jobs-stale"
        title={copy.jobsStaleTitle}
        description={copy.jobsStaleDescription}
        jobs={stale?.items ?? null}
        total={stale?.total ?? 0}
        page={stalePage}
        pageSize={JOBS_PAGE_SIZE}
        onPage={setStalePage}
        loading={loadingJobs}
        error={errorText(jobErrors.stale, copy.staleLoadFailed)}
        onRetry={reload}
        variant="stale"
        now={now}
        formatted={formatted}
        emptyTitle={copy.jobsStaleEmptyTitle}
        emptyDescription={copy.jobsStaleEmptyDescription}
      />

      <section className="mb-2" aria-label={copy.reviewSectionAria}>
        <div className="mb-3">
          <h2 className="text-[15px] font-bold text-[var(--fd-ink)]">{copy.reviewTitle}</h2>
          <p className="mt-0.5 text-[12px] text-[var(--fd-ink-muted)]">
            {copy.reviewSubtitle}
          </p>
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          <OpsIssuesPanel
            id="ops-unknown"
            kind="unknown"
            level={3}
            items={unknownIssues?.items ?? null}
            total={unknownIssues?.total ?? 0}
            page={unknownPage}
            pageSize={ISSUES_PAGE_SIZE}
            onPage={setUnknownPage}
            loading={loadingIssues}
            error={errorText(issueErrors.unknown, copy.unknownLoadFailed)}
            onRetry={reload}
            formatted={formatted}
          />
          <OpsIssuesPanel
            id="ops-failed"
            kind="failed"
            level={3}
            items={failedIssues?.items ?? null}
            total={failedIssues?.total ?? 0}
            page={failedPage}
            pageSize={ISSUES_PAGE_SIZE}
            onPage={setFailedPage}
            loading={loadingIssues}
            error={errorText(issueErrors.failed, copy.failedLoadFailed)}
            onRetry={reload}
            formatted={formatted}
          />
        </div>
      </section>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Link href="/messages" className="fd-btn fd-btn-secondary h-11">
          {copy.navMessages}
        </Link>
        <Link href={messagesHref({ status: "unknown" })} className="fd-btn fd-btn-secondary h-11">
          {copy.navUnknown}
        </Link>
        <Link href="/campaigns" className="fd-btn fd-btn-secondary h-11">
          {copy.navCampaigns}
        </Link>
        <Link href="/audit" className="fd-btn fd-btn-secondary h-11">
          {copy.navAudit}
        </Link>
      </div>
    </>
  );
}
