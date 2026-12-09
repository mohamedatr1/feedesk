"use client";

import { StatusPill } from "@/components/StatusPill";
import { messageStatusMeta } from "@/components/messages/message-format";
import { useI18n } from "@/lib/i18n";

export function MessageStatusPill({ status }: { status: string }) {
  const { locale } = useI18n();
  const meta = messageStatusMeta(status, locale);
  return <StatusPill tone={meta?.tone ?? "neutral"}>{meta?.label ?? "—"}</StatusPill>;
}
