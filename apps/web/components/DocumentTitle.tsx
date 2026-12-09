"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useI18n, type Locale } from "@/lib/i18n";

type Title = { en: string; ar: string };

/**
 * Route-aware document titles in the active interface language.
 *
 * Next.js metadata only knows the default language at build time, so this
 * client hook supplies the matching title when the dashboard is switched to
 * Arabic. Longest prefixes are checked first.
 */
const ROUTES: Array<{ pattern: RegExp; title: Title }> = [
  { pattern: /^\/settings\/users/, title: { en: "Users", ar: "إدارة المستخدمين" } },
  {
    pattern: /^\/settings\/templates/,
    title: { en: "Message templates", ar: "قوالب الرسائل" },
  },
  { pattern: /^\/settings/, title: { en: "Settings", ar: "الإعدادات" } },
  { pattern: /^\/statements/, title: { en: "Statements", ar: "كشوف الأقساط" } },
  { pattern: /^\/campaigns/, title: { en: "Campaigns", ar: "الحملات" } },
  { pattern: /^\/messages/, title: { en: "Messages", ar: "سجل الرسائل" } },
  { pattern: /^\/operations/, title: { en: "Message operations", ar: "عمليات الرسائل" } },
  { pattern: /^\/audit/, title: { en: "Audit log", ar: "سجل العمليات" } },
  { pattern: /^\/login/, title: { en: "Sign in", ar: "تسجيل الدخول" } },
  { pattern: /^\/change-password/, title: { en: "Change password", ar: "تغيير كلمة المرور" } },
  { pattern: /^\/(?:$|\?)/, title: { en: "Dashboard", ar: "الرئيسية" } },
];

function resolveTitle(pathname: string, locale: Locale): string {
  const match = ROUTES.find((route) => route.pattern.test(pathname));
  return match ? match.title[locale] : "FeeDesk";
}

export function DocumentTitle() {
  const pathname = usePathname();
  const { locale } = useI18n();

  useEffect(() => {
    document.title = `${resolveTitle(pathname || "/", locale)} — FeeDesk`;
  }, [pathname, locale]);

  return null;
}
