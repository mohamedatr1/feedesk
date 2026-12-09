"use client";

import { Check, Globe } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useI18n, type Locale } from "@/lib/i18n";

const OPTIONS: Array<{ value: Locale }> = [{ value: "ar" }, { value: "en" }];

/**
 * Globe button that switches the interface between Arabic (RTL) and English
 * (LTR). Menu labels follow the active interface language so English mode
 * contains no Arabic chrome.
 */
export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const close = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close(true);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, close]);

  useEffect(() => {
    if (!open) return;
    const current = menuRef.current?.querySelector<HTMLButtonElement>(
      '[role="menuitemradio"][aria-checked="true"]',
    );
    current?.focus();
  }, [open]);

  function choose(next: Locale) {
    setLocale(next);
    close(true);
  }

  function moveFocus(direction: 1 | -1) {
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]') ?? [],
    );
    if (items.length === 0) return;
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    const next = (index + direction + items.length) % items.length;
    items[next]?.focus();
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex h-9 items-center gap-1.5 rounded-full px-2 text-[var(--fd-ink-muted)] hover:bg-[var(--fd-surface-alt)]"
        aria-label={t("shell.language")}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        title={t("shell.language")}
      >
        <Globe size={18} aria-hidden />
        <span className="text-[11px] font-semibold" aria-hidden>
          {locale === "en" ? "EN" : "ع"}
        </span>
      </button>

      {open && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={t("shell.language")}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              moveFocus(1);
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              moveFocus(-1);
            }
          }}
          className="absolute end-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-[var(--fd-radius-control)] border border-[var(--fd-line)] bg-[var(--fd-surface)] p-1 shadow-[var(--fd-shadow-pop)]"
        >
          {OPTIONS.map((option) => {
            const selected = option.value === locale;
            const label = t(
              option.value === "ar" ? "shell.languageArabic" : "shell.languageEnglish",
            );
            return (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                lang={option.value}
                onClick={() => choose(option.value)}
                className="flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-start text-sm text-[var(--fd-ink)] hover:bg-[var(--fd-surface-alt)]"
              >
                <span>{label}</span>
                {selected && <Check size={15} aria-hidden className="text-[var(--fd-brand)]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
