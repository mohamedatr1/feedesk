"use client";

import { StatusPill } from "@/components/StatusPill";
import { campaignStatusMeta } from "@/components/campaigns/campaign-format";
import { useI18n } from "@/lib/i18n";

export function CampaignStatusPill({ status }: { status: string }) {
  const { locale } = useI18n();
  const meta = campaignStatusMeta(locale)[status];
  return <StatusPill tone={meta?.tone ?? "neutral"}>{meta?.label ?? "—"}</StatusPill>;
}
