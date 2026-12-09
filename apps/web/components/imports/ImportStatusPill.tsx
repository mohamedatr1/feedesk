"use client";

import { LoaderCircle } from "lucide-react";
import { StatusPill } from "@/components/StatusPill";
import type { ImportStatus } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { importStatusLabel, importStatusOptions } from "@/lib/copy/imports";

export { importStatusLabel, importStatusOptions };

type Tone = "neutral" | "amber" | "green" | "red";

function toneFor(status: string): Tone {
  switch (status) {
    case "review_required":
      return "amber";
    case "ready_to_confirm":
    case "confirmed":
      return "green";
    case "failed":
    case "cancelled":
      return "red";
    default:
      return "neutral";
  }
}

export function ImportStatusPill({ status }: { status: ImportStatus | string }) {
  const { locale } = useI18n();
  return (
    <StatusPill tone={toneFor(status)}>
      {status === "processing" && (
        <LoaderCircle size={12} className="animate-spin" aria-hidden />
      )}
      {importStatusLabel(status, locale)}
    </StatusPill>
  );
}
