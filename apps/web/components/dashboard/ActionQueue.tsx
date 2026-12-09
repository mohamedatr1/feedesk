import Link from "next/link";
import {
  ArrowUpLeft,
  ArrowUpRight,
  CheckCircle2,
  CircleAlert,
  CircleHelp,
  FileSearch,
  Info,
  Loader,
  Megaphone,
  Scale,
  Send,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { formatNumber, type DashboardActionItem } from "@/lib/api";
import { useI18n, type MessageKey } from "@/lib/i18n";
import { EmptyState } from "@/components/EmptyState";
import { StatusPill } from "@/components/StatusPill";
import {
  safeInternalTarget,
  severityMeta,
} from "@/components/dashboard/dashboard-format";

type SeverityTone = "neutral" | "amber" | "red";

type ActionMeta = {
  titleKey: MessageKey;
  descriptionKey: MessageKey;
  actionKey: MessageKey;
  icon: LucideIcon;
};

/**
 * Action codes are backend-owned. Known codes get a sentence; an unknown code
 * is shown verbatim with a neutral row so nothing is invented on the client.
 */
const ACTION_META: Record<string, ActionMeta> = {
  imports_awaiting_review: {
    titleKey: "queue.imports_awaiting_review.title",
    descriptionKey: "queue.imports_awaiting_review.description",
    actionKey: "queue.imports_awaiting_review.action",
    icon: FileSearch,
  },
  imports_processing: {
    titleKey: "queue.imports_processing.title",
    descriptionKey: "queue.imports_processing.description",
    actionKey: "queue.imports_processing.action",
    icon: Loader,
  },
  imports_failed: {
    titleKey: "queue.imports_failed.title",
    descriptionKey: "queue.imports_failed.description",
    actionKey: "queue.imports_failed.action",
    icon: CircleAlert,
  },
  campaigns_awaiting_approval: {
    titleKey: "queue.campaigns_awaiting_approval.title",
    descriptionKey: "queue.campaigns_awaiting_approval.description",
    actionKey: "queue.campaigns_awaiting_approval.action",
    icon: Send,
  },
  campaigns_active: {
    titleKey: "queue.campaigns_active.title",
    descriptionKey: "queue.campaigns_active.description",
    actionKey: "queue.campaigns_active.action",
    icon: Megaphone,
  },
  messages_failed_recent: {
    titleKey: "queue.messages_failed_recent.title",
    descriptionKey: "queue.messages_failed_recent.description",
    actionKey: "queue.messages_failed_recent.action",
    icon: CircleAlert,
  },
  messages_unknown_recent: {
    titleKey: "queue.messages_unknown_recent.title",
    descriptionKey: "queue.messages_unknown_recent.description",
    actionKey: "queue.messages_unknown_recent.action",
    icon: CircleHelp,
  },
  messages_reconciliation_required: {
    titleKey: "queue.messages_reconciliation_required.title",
    descriptionKey: "queue.messages_reconciliation_required.description",
    actionKey: "queue.messages_reconciliation_required.action",
    icon: Scale,
  },
};

const ICON_TONE: Record<SeverityTone, string> = {
  neutral: "bg-[var(--fd-surface-alt)] text-[var(--fd-ink-muted)]",
  amber: "bg-[var(--fd-amber-soft)] text-[var(--fd-amber-text)]",
  red: "bg-[var(--fd-red-soft)] text-[var(--fd-red-text)]",
};

export function ActionQueue({ items }: { items: DashboardActionItem[] }) {
  const { t, locale } = useI18n();
  const Arrow = locale === "ar" ? ArrowUpLeft : ArrowUpRight;
  // Count-zero rows are absent from the queue, so the empty state is positive.
  const rows = items.filter((item) => Number.isFinite(item.count) && item.count > 0);

  return (
    <section className="fd-card flex flex-col overflow-hidden" aria-labelledby="dashboard-actions-title">
      <div className="flex items-center gap-2 border-b border-[var(--fd-line)] px-5 py-4">
        <span aria-hidden className="h-4 w-1 rounded-full bg-[var(--fd-brand)]" />
        <h2 id="dashboard-actions-title" className="text-[15px] font-bold text-[var(--fd-ink)]">
          {t("dashboard.needsAction")}
        </h2>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon={CheckCircle2}
          title={t("dashboard.noPendingActions")}
          description={t("dashboard.noPendingActionsDescription")}
        />
      ) : (
        <ul className="divide-y divide-[var(--fd-line)]">
          {rows.map((item, index) => {
            const meta = ACTION_META[item.code];
            const Icon = meta?.icon ?? Info;
            const severity = severityMeta(item.severity, locale);
            const tone: SeverityTone = severity?.tone ?? "neutral";
            const target = safeInternalTarget(item.target);

            const content = (
              <div className="flex min-h-[64px] flex-wrap items-center gap-3 px-5 py-3.5">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${ICON_TONE[tone]}`}
                >
                  <Icon size={18} strokeWidth={1.8} aria-hidden />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[var(--fd-ink)]">
                    {meta ? t(meta.titleKey) : <bdi dir="ltr">{item.code}</bdi>}
                    <span className="fd-pill fd-pill-neutral tabular-nums">
                      {formatNumber(item.count)}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[12px] leading-6 text-[var(--fd-ink-muted)]">
                    {meta ? t(meta.descriptionKey) : t("dashboard.needsFollowUp")}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {severity && <StatusPill tone={severity.tone}>{severity.label}</StatusPill>}
                  {target && (
                    <span className="fd-btn fd-btn-primary h-11 px-3 text-[12px]">
                      {meta ? t(meta.actionKey) : t("dashboard.open")}
                      <Arrow size={14} aria-hidden />
                    </span>
                  )}
                </div>
              </div>
            );

            return (
              <li key={`${item.code}-${index}`}>
                {target ? (
                  <Link
                    href={target}
                    className="block transition hover:bg-[var(--fd-surface-alt)]"
                  >
                    {content}
                  </Link>
                ) : (
                  <div>{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
