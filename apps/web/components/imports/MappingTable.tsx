"use client";

import { useState } from "react";
import { MAPPING_FIELDS, type ColumnMapping } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import { importFieldLabel, importsCopy, type ImportsCopyKey } from "@/lib/copy/imports";

const MANUAL = "__manual__";

/** Fields whose source header is mapped more than once. */
export function duplicateMappingFields(mapping: ColumnMapping): string[] {
  const counts = new Map<string, number>();
  Object.values(mapping).forEach((header) => {
    if (header) counts.set(header, (counts.get(header) ?? 0) + 1);
  });
  return Object.entries(mapping)
    .filter(([, header]) => Boolean(header) && (counts.get(header) ?? 0) > 1)
    .map(([field]) => field);
}

function requirementKey(field: string): ImportsCopyKey {
  if (field === "guardian_name" || field === "remaining_balance" || field === "currency") {
    return "reqRequired";
  }
  if (field === "guardian_phone") {
    return "reqReminder";
  }
  return "reqOptional";
}

export function MappingTable({
  headers,
  mapping,
  suggested,
  onChange,
  disabled = false,
}: {
  headers: string[];
  mapping: ColumnMapping;
  suggested?: ColumnMapping | null;
  onChange: (field: string, header: string) => void;
  disabled?: boolean;
}) {
  const { locale } = useI18n();
  const copy = importsCopy(locale);
  const [manualFields, setManualFields] = useState<Record<string, boolean>>({});
  const duplicates = duplicateMappingFields(mapping);

  const requirementLabel = (field: string) => copy[requirementKey(field)];
  const requirementTone = (field: string) => {
    const key = requirementKey(field);
    if (key === "reqRequired") return "text-[var(--fd-red-text)]";
    if (key === "reqReminder") return "text-[var(--fd-amber-text)]";
    return "text-[var(--fd-ink-subtle)]";
  };

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="fd-table min-w-[620px]">
          <caption className="sr-only">{copy.mappingTableCaption}</caption>
          <thead>
            <tr>
              <th scope="col">{copy.colField}</th>
              <th scope="col">{copy.colRequirement}</th>
              <th scope="col">{copy.colFileColumn}</th>
              <th scope="col" className="w-[1%] whitespace-nowrap">
                {copy.colSuggestion}
              </th>
            </tr>
          </thead>
          <tbody>
            {MAPPING_FIELDS.map((field) => {
              const selectId = `mapping-${field}`;
              const reqKey = requirementKey(field);
              const reqMarker = reqKey === "reqRequired" ? "*" : reqKey === "reqReminder" ? "†" : "—";
              const reqTone = requirementTone(field);
              const fieldLabel = importFieldLabel(field, locale);
              const isManual =
                (manualFields[field] && !mapping[field]) ||
                (Boolean(mapping[field]) && !headers.includes(mapping[field]));
              const selectValue = isManual ? MANUAL : mapping[field] ?? "";
              const isSuggested =
                Boolean(suggested?.[field]) && mapping[field] === suggested?.[field];
              const isDuplicate = duplicates.includes(field);
              const otherField = Object.entries(mapping).find(
                ([other, header]) =>
                  other !== field && Boolean(header) && header === mapping[field],
              )?.[0];
              return (
                <tr key={field}>
                  <td>
                    <label htmlFor={selectId} className="font-medium text-[var(--fd-ink)]">
                      {fieldLabel}
                    </label>
                  </td>
                  <td className="whitespace-nowrap text-[11px]">
                    <span className={`font-semibold ${reqTone}`}>{reqMarker}</span>{" "}
                    <span className={reqTone}>{requirementLabel(field)}</span>
                  </td>
                  <td>
                    <select
                      id={selectId}
                      className={`fd-input h-11 w-full min-w-[180px] ${
                        isDuplicate ? "border-[var(--fd-red)]" : ""
                      }`}
                      value={selectValue}
                      onChange={(event) => {
                        const value = event.target.value;
                        if (value === MANUAL) {
                          setManualFields((current) => ({ ...current, [field]: true }));
                          onChange(field, "");
                        } else {
                          setManualFields((current) => ({ ...current, [field]: false }));
                          onChange(field, value);
                        }
                      }}
                      disabled={disabled || headers.length === 0}
                      aria-invalid={isDuplicate || undefined}
                      aria-describedby={isDuplicate ? `mapping-error-${field}` : undefined}
                    >
                      <option value="">{copy.optionNone}</option>
                      {headers.map((header) => (
                        <option key={header} value={header}>
                          {header}
                        </option>
                      ))}
                      <option value={MANUAL}>{copy.optionManual}</option>
                    </select>

                    {isManual && (
                      <div className="mt-2">
                        <label
                          htmlFor={`mapping-manual-${field}`}
                          className="mb-1 block text-[11px] text-[var(--fd-ink-muted)]"
                        >
                          {copy.manualColumnLabel}
                        </label>
                        <input
                          id={`mapping-manual-${field}`}
                          className="fd-input h-11 text-[12px]"
                          value={mapping[field] ?? ""}
                          onChange={(event) => onChange(field, event.target.value)}
                          placeholder={copy.manualColumnPlaceholder}
                          disabled={disabled}
                          aria-invalid={isDuplicate || undefined}
                          aria-describedby={isDuplicate ? `mapping-error-${field}` : undefined}
                        />
                        <p className="mt-1 text-[10px] text-[var(--fd-ink-subtle)]">
                          {copy.manualColumnHint}
                        </p>
                      </div>
                    )}

                    {isDuplicate && (
                      <p
                        id={`mapping-error-${field}`}
                        role="alert"
                        className="mt-1 text-[11px] text-[var(--fd-red-text)]"
                      >
                        {copy.duplicateUsedBefore}
                        {otherField ? importFieldLabel(otherField, locale) : copy.otherField}
                        {copy.duplicateUsedAfter}
                      </p>
                    )}
                  </td>
                  <td className="whitespace-nowrap">
                    {isSuggested ? (
                      <span className="fd-pill fd-pill-green">{copy.autoMatched}</span>
                    ) : mapping[field] ? (
                      <span className="fd-pill fd-pill-neutral">{copy.manualMatch}</span>
                    ) : (
                      <span className="text-[11px] text-[var(--fd-ink-subtle)]">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="border-t border-[var(--fd-line)] px-4 py-2.5 text-[11px] leading-5 text-[var(--fd-ink-muted)]">
        {copy.noPhoneNote}
      </p>

      {headers.length === 0 && (
        <p className="border-t border-[var(--fd-line)] px-4 py-3 text-[12px] text-[var(--fd-ink-muted)]">
          {copy.noHeaders}
        </p>
      )}
    </div>
  );
}
