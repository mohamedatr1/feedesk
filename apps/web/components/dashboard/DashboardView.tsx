"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  FileSearch,
  Info,
  Lock,
  RefreshCw,
  Send,
  Upload,
  Users,
  Wallet,
} from "lucide-react";
import {
  ApiError,
  api,
  formatDateTime,
  formatNumber,
  type DashboardData,
} from "@/lib/api";
import { useSession } from "@/lib/session";
import { useI18n } from "@/lib/i18n";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { messagesHref } from "@/components/messages/message-format";
import { ActionQueue } from "@/components/dashboard/ActionQueue";
import { ActivityTable } from "@/components/dashboard/ActivityTable";
import { KpiCard, type KpiCurrencyTotal, type KpiCurrencyTrend } from "@/components/dashboard/KpiCard";
import { ProviderCard } from "@/components/dashboard/ProviderCard";
import { QuickMetrics, type QuickMetric } from "@/components/dashboard/QuickMetrics";
import {
  countPhrase,
  currencyDelta,
  currencyDisplay,
  currencyEntries,
  currencySeries,
} from "@/components/dashboard/dashboard-format";

const ACTIVITY_LIMIT = 5;
const TREND_DAYS = 30;

export function DashboardView() {
  const { user, settings } = useSession();
  const { t, locale } = useI18n();
  const isAdmin = user.role === "admin";

  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [forbidden, setForbidden] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [refreshedAt, setRefreshedAt] = useState<string | null>(null);

  const formatted = useCallback(
    (value: string | null) =>
      value
        ? formatDateTime(value, {
            locale: locale === "ar" ? settings?.locale : "en-US",
            timeZone: settings?.timezone,
          })
        : "—",
    [settings?.locale, settings?.timezone, locale],
  );

  useEffect(() => {
    // Keep the browser tab in the active language while this page is mounted.
    document.title = `${t("dashboard.title")} — FeeDesk`;
  }, [t, locale]);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    setSessionExpired(false);
    setForbidden(false);

    api
      .getDashboard({ activity_limit: ACTIVITY_LIMIT, trend_days: TREND_DAYS })
      .then((result) => {
        if (!mounted) return;
        setData(result);
        if (reloadKey > 0) setRefreshedAt(formatDateTime(new Date().toISOString()));
      })
      .catch((err: unknown) => {
        if (!mounted) return;
        if (err instanceof ApiError && err.status === 401) {
          setSessionExpired(true);
        } else if (err instanceof ApiError && err.status === 403) {
          setForbidden(true);
        } else {
          setError(
            err instanceof ApiError
              ? locale === "en"
                ? err.message
                : err.messageAr
              : t("dashboard.loadError"),
          );
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [reloadKey]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  if (forbidden) {
    return (
      <>
        <PageHeader title={t("dashboard.title")} subtitle={t("dashboard.subtitle")} />
        <div className="fd-card">
          <EmptyState
            icon={Lock}
            title={t("dashboard.forbiddenTitle")}
            description={t("dashboard.forbiddenDescription")}
          />
        </div>
      </>
    );
  }

  const counts = data?.counts ?? null;
  const totals = currencyEntries(data?.totals_by_currency);

  const trends = data?.trends ?? null;
  const trendsAvailable = trends?.available === true;
  const basisDays = trends?.basis_days ?? 0;

  /**
   * Per-currency trend only. A currency without a finite `pct` gets no delta,
   * and nothing is aggregated across currencies.
   */
  function trendForCurrency(currency: string): KpiCurrencyTrend | null {
    if (!trends || !trendsAvailable) return null;
    const pct = currencyDelta(trends.deltas, currency);
    if (pct === null) return null;
    return { pct, points: currencySeries(trends.series, currency) };
  }

  const currencyTotals: KpiCurrencyTotal[] = totals.map(([currency, amount]) => ({
    currency,
    amount,
    label: currencyDisplay(currency, settings?.default_currency, settings?.currency_symbol),
    trend: trendForCurrency(currency),
  }));

  const totalsHint =
    totals.length === 0
      ? t("dashboard.noOutstanding")
      : (counts?.outstanding_records ?? 0) > 0
        ? t("dashboard.totalsAcross", {
            count: countPhrase(counts?.outstanding_records ?? 0, "records", locale),
          })
        : t("dashboard.fromConfirmed");

  const guardiansHint =
    (counts?.outstanding_guardians ?? 0) > 0
      ? t("dashboard.guardiansHaveBalance")
      : t("dashboard.noGuardiansOwe");

  const reviewHint =
    (counts?.imports_awaiting_review ?? 0) > 0
      ? (counts?.imports_total ?? 0) > 0
        ? t("dashboard.reviewOfTotal", {
            count: countPhrase(counts?.imports_total ?? 0, "imports", locale),
          })
        : t("dashboard.awaitingImportDecision")
      : t("dashboard.noImportsAwaiting");

  const approvalHint =
    (counts?.campaigns_awaiting_approval ?? 0) > 0
      ? (counts?.campaigns_total ?? 0) > 0
        ? t("dashboard.approvalOfTotal", {
            count: countPhrase(counts?.campaigns_total ?? 0, "campaigns", locale),
          })
        : t("dashboard.awaitingAdminApproval")
      : t("dashboard.noCampaignsAwaiting");

  const quickItems: QuickMetric[] = counts
    ? [
        {
          label: t("dashboard.quickImportsProcessing"),
          value: counts.imports_processing,
          href: "/statements",
        },
        {
          label: t("dashboard.quickActiveCampaigns"),
          value: counts.campaigns_active,
          href: "/campaigns",
        },
        {
          label: t("dashboard.quickFailedMessages"),
          value: counts.messages_failed_recent,
          href: messagesHref({ status: "failed" }),
          tone: counts.messages_failed_recent > 0 ? "red" : "neutral",
        },
        {
          label: t("dashboard.quickUnknownMessages"),
          value: counts.messages_unknown_recent,
          href: messagesHref({ status: "unknown" }),
          tone: counts.messages_unknown_recent > 0 ? "amber" : "neutral",
        },
      ]
    : [];

  return (
    <>
      <PageHeader
        title={t("dashboard.title")}
        subtitle={t("dashboard.subtitle")}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={reload}
              disabled={loading}
              className="fd-btn fd-btn-secondary h-11"
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} aria-hidden />
              {t("dashboard.refresh")}
            </button>
            <Link href="/statements/upload" className="fd-btn fd-btn-primary h-11">
              <Upload size={16} aria-hidden />
              {t("dashboard.upload")}
            </Link>
          </div>
        }
      />

      <p role="status" className="mb-4 min-h-[18px] text-[12px] text-[var(--fd-ink-muted)]">
        {loading
          ? data
            ? t("dashboard.refreshing")
            : t("dashboard.loading")
          : data
            ? (
                <>
                  {t("dashboard.dataAsOf")} <bdi dir="ltr">{data.as_of_date}</bdi>
                  {" · "}
                  {t("dashboard.generatedAt")} <bdi dir="ltr">{formatted(data.generated_at)}</bdi>
                  {refreshedAt && (
                    <>
                      {" · "}
                      {t("dashboard.screenRefreshed")} <bdi dir="ltr">{refreshedAt}</bdi>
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
          <span>{t("dashboard.sessionExpired")}</span>
          <Link href="/login?reason=expired" className="fd-btn fd-btn-secondary h-11 px-3 text-[12px]">
            {t("dashboard.signIn")}
          </Link>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--fd-radius-control)] bg-[var(--fd-red-soft)] px-4 py-3 text-[12px] text-[var(--fd-red-text)]"
        >
          <span>{t("dashboard.loadError")} {error}</span>
          <button
            type="button"
            onClick={reload}
            className="fd-btn fd-btn-secondary h-11 px-3 text-[12px]"
          >
            <RefreshCw size={14} aria-hidden />
            {t("dashboard.retry")}
          </button>
        </div>
      )}

      {data ? (
        <div aria-busy={loading}>
          <section aria-labelledby="dashboard-kpis-title">
            <h2 id="dashboard-kpis-title" className="sr-only">
              {t("dashboard.kpiSummary")}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
              <KpiCard
                className="col-span-2 xl:col-span-1"
                label={t("dashboard.totalOutstanding")}
                icon={Wallet}
                currencyTotals={currencyTotals}
                hint={totalsHint}
                basisDays={basisDays}
              />
              <KpiCard
                label={t("dashboard.guardiansWithBalances")}
                icon={Users}
                value={counts ? formatNumber(counts.outstanding_guardians) : "—"}
                hint={guardiansHint}
              />
              <KpiCard
                label={t("dashboard.importsAwaitingReview")}
                icon={FileSearch}
                value={counts ? formatNumber(counts.imports_awaiting_review) : "—"}
                hint={reviewHint}
              />
              <KpiCard
                label={t("dashboard.campaignsAwaitingApproval")}
                icon={Send}
                value={counts ? formatNumber(counts.campaigns_awaiting_approval) : "—"}
                hint={approvalHint}
              />
            </div>

            {!trendsAvailable && (
              <p className="mt-2 flex items-center gap-1.5 px-1 text-[12px] text-[var(--fd-ink-muted)]">
                <Info size={14} aria-hidden className="shrink-0" />
                {t("dashboard.trendsUnavailable")}
              </p>
            )}
          </section>

          {quickItems.length > 0 && (
            <div className="mt-4">
              <QuickMetrics items={quickItems} />
            </div>
          )}

          <div className="mt-5 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
            <ActionQueue items={data.action_queue ?? []} />
            <ProviderCard isAdmin={isAdmin} />
          </div>

          <ActivityTable
            items={data.recent_activity ?? []}
            isAdmin={isAdmin}
            formatted={formatted}
          />
        </div>
      ) : loading ? (
        <div aria-hidden>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className={`fd-skeleton h-[150px] ${index === 0 ? "col-span-2 xl:col-span-1" : ""}`}
              />
            ))}
          </div>
          <div className="fd-skeleton mt-4 h-[76px]" />
          <div className="mt-5 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
            <div className="fd-skeleton h-[300px]" />
            <div className="fd-skeleton h-[240px]" />
          </div>
          <div className="fd-skeleton mt-5 h-[260px]" />
        </div>
      ) : null}
    </>
  );
}
