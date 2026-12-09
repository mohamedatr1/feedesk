"use client";

import { useI18n, type Locale } from "@/lib/i18n";

/**
 * Audit-log page copy. `ar` is the source text; `en` is type-checked against
 * its keys so a new string cannot ship in only one language.
 */
const ar = {
  title: "سجل العمليات",
  subtitle: "سجل غير قابل للتعديل للمهام الإدارية.",
  subtitleWithTotal: "سجل غير قابل للتعديل للمهام الإدارية. إجمالي الأحداث: {count}.",
  caption: "سجل العمليات الإدارية، الأحدث أولاً",
  colAction: "العملية",
  colUser: "المستخدم",
  colEntity: "الكيان",
  colId: "المعرّف",
  colDateTime: "التاريخ والوقت",
  emptyTitle: "لا توجد أحداث بعد",
  emptyDescription: "ستظهر هنا عمليات تسجيل الدخول، تعديل الإعدادات، وإدارة المستخدمين.",
  loadingEvents: "جارٍ تحميل الأحداث…",
  showing: "عرض {shown} من {total}",
  refresh: "تحديث",
  loadError: "تعذر تحميل سجل العمليات.",
};

export type AuditCopy = typeof ar;

const en: Record<keyof typeof ar, string> = {
  title: "Audit log",
  subtitle: "An immutable record of administrative actions.",
  subtitleWithTotal: "An immutable record of administrative actions. Total events: {count}.",
  caption: "Administrative audit log, newest first",
  colAction: "Action",
  colUser: "User",
  colEntity: "Entity",
  colId: "ID",
  colDateTime: "Date and time",
  emptyTitle: "No events yet",
  emptyDescription: "Sign-ins, settings changes, and user management appear here.",
  loadingEvents: "Loading events…",
  showing: "Showing {shown} of {total}",
  refresh: "Refresh",
  loadError: "Could not load the audit log.",
};

export function auditCopy(locale: Locale): AuditCopy {
  return locale === "en" ? en : ar;
}

export function useAuditCopy(): AuditCopy {
  const { locale } = useI18n();
  return auditCopy(locale);
}
