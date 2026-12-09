"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useCampaignsCopy } from "@/lib/copy/campaigns";
import { campaignStatusMeta } from "@/components/campaigns/campaign-format";

export function CampaignFilterTabs({
  current,
  counts,
}: {
  current: string;
  counts: Record<string, number | null>;
}) {
  const { locale } = useI18n();
  const copy = useCampaignsCopy();
  const meta = campaignStatusMeta(locale);

  const tabs: Array<{ value: string; label: string; href: string }> = [
    { value: "", label: copy.listFilterAll, href: "/campaigns" },
    { value: "draft", label: meta.draft.tabLabel, href: "/campaigns?status=draft" },
    {
      value: "awaiting_approval",
      label: meta.awaiting_approval.tabLabel,
      href: "/campaigns?status=awaiting_approval",
    },
    { value: "approved", label: meta.approved.tabLabel, href: "/campaigns?status=approved" },
    { value: "cancelled", label: meta.cancelled.tabLabel, href: "/campaigns?status=cancelled" },
  ];

  return (
    <nav
      aria-label={copy.listFilterAria}
      className="flex flex-wrap items-center gap-1 rounded-[var(--fd-radius-control)] border border-[var(--fd-line)] bg-[var(--fd-surface)] p-1"
    >
      {tabs.map((tab) => {
        const active = current === tab.value;
        const count = counts[tab.value];
        return (
          <Link
            key={tab.value || "all"}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-[var(--fd-radius-control)] px-3 py-2 text-[13px] font-medium transition ${
              active
                ? "bg-[var(--fd-brand)] text-white"
                : "text-[var(--fd-ink-muted)] hover:bg-[var(--fd-surface-alt)]"
            }`}
          >
            {tab.label}
            {count != null && (
              <span
                className={`tabular-nums text-[11px] ${
                  active ? "text-white/80" : "text-[var(--fd-ink-subtle)]"
                }`}
              >
                {count.toLocaleString("en-US")}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export function CampaignBreadcrumb({ label }: { label?: string }) {
  const copy = useCampaignsCopy();
  return (
    <nav aria-label={copy.breadcrumbAria} className="mb-3">
      <ol className="flex flex-wrap items-center gap-1 text-[12px] text-[var(--fd-ink-muted)]">
        <li>
          <Link href="/campaigns" className="hover:text-[var(--fd-ink)] hover:underline">
            {copy.listTitle}
          </Link>
        </li>
        {label && (
          <>
            <li aria-hidden>
              <ChevronLeft size={14} className="rtl:rotate-180" />
            </li>
            <li aria-current="page" className="min-w-0 text-[var(--fd-ink)]">
              <bdi dir="auto" className="truncate">
                {label}
              </bdi>
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}
