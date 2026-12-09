"use client";

import { TriangleAlert } from "lucide-react";
import type { TemplateSummary } from "@/lib/api";
import { interpolate } from "@/lib/i18n";
import { useTemplatesCopy } from "@/lib/copy/templates";
import { Dialog } from "@/components/Dialog";

export function ActivateVersionDialog({
  template,
  busy,
  error,
  onClose,
  onConfirm,
}: {
  template: TemplateSummary | null;
  busy: boolean;
  error: string | null;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const copy = useTemplatesCopy();
  const open = template !== null;
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={
        template
          ? interpolate(copy.activateTitle, { version: template.version })
          : copy.activateTitleNoVersion
      }
      description={
        template
          ? interpolate(copy.activateDescription, { name: template.name })
          : undefined
      }
      busy={busy}
    >
      {template && template.unknown_variables.length > 0 && (
        <p className="flex items-start gap-2 rounded-[var(--fd-radius-control)] bg-[var(--fd-amber-soft)] p-3 text-[12px] leading-6 text-[var(--fd-amber-text)]">
          <TriangleAlert size={15} className="mt-1 shrink-0" aria-hidden />
          <span>{copy.activateUnknownWarning}</span>
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="mt-3 rounded-[var(--fd-radius-control)] bg-[var(--fd-red-soft)] px-3 py-2 text-[12px] text-[var(--fd-red-text)]"
        >
          {error}
        </p>
      )}

      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          className="fd-btn fd-btn-secondary h-11"
          onClick={onClose}
          disabled={busy}
          data-autofocus
        >
          {copy.cancel}
        </button>
        <button
          type="button"
          className="fd-btn fd-btn-primary h-11"
          onClick={onConfirm}
          disabled={busy || !template}
        >
          {busy ? copy.activating : copy.activate}
        </button>
      </div>
    </Dialog>
  );
}
