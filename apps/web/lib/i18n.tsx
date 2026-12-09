"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/**
 * Lightweight dashboard localization.
 *
 * The app is Arabic-first, so Arabic is the source of truth and the default.
 * English is an opt-in display language chosen from the globe switcher; the
 * choice is remembered per browser and toggles the document direction too.
 */

export type Locale = "ar" | "en";

const STORAGE_KEY = "feedesk.locale";

const en = {
  // Shell
  "shell.skipToContent": "Skip to content",
  "shell.closeMenu": "Close menu",
  "shell.openMenu": "Open menu",
  "shell.primaryNav": "Main navigation",
  "shell.notifications": "Notifications",
  "shell.logout": "Log out",
  "shell.brandFallback": "Fee management",
  "shell.language": "Language",
  "shell.languageArabic": "Arabic",
  "shell.languageEnglish": "English",
  "role.admin": "System administrator",
  "role.staff": "Administrative staff",

  // Navigation
  "nav.home": "Home",
  "nav.statements": "Statements",
  "nav.campaigns": "Campaigns",
  "nav.messages": "Messages",
  "nav.operations": "Message operations",
  "nav.audit": "Audit log",
  "nav.settings": "Settings",

  // Dashboard page
  "dashboard.title": "Dashboard",
  "dashboard.subtitle": "An overview of the financial position and reminder status.",
  "dashboard.refresh": "Refresh",
  "dashboard.upload": "Upload statements",
  "dashboard.forbiddenTitle": "You do not have permission to view the dashboard.",
  "dashboard.forbiddenDescription":
    "Contact your administrator if you need access to these figures.",
  "dashboard.loading": "Loading the dashboard…",
  "dashboard.refreshing": "Refreshing dashboard data…",
  "dashboard.dataAsOf": "Data as of",
  "dashboard.generatedAt": "Generated",
  "dashboard.screenRefreshed": "Screen refreshed",
  "dashboard.sessionExpired": "Your session has expired. Sign in again.",
  "dashboard.signIn": "Sign in",
  "dashboard.loadError": "Could not load the dashboard.",
  "dashboard.retry": "Try again",
  "dashboard.kpiSummary": "Key figures",
  "dashboard.totalOutstanding": "Total outstanding",
  "dashboard.guardiansWithBalances": "Guardians with balances",
  "dashboard.importsAwaitingReview": "Statements awaiting review",
  "dashboard.campaignsAwaitingApproval": "Campaigns awaiting approval",
  "dashboard.noOutstanding": "No confirmed outstanding balances.",
  "dashboard.totalsAcross": "Across {count}",
  "dashboard.fromConfirmed": "From confirmed statements.",
  "dashboard.guardiansHaveBalance": "They have a remaining balance in confirmed statements.",
  "dashboard.noGuardiansOwe": "No guardians have outstanding balances.",
  "dashboard.reviewOfTotal": "Out of {count}",
  "dashboard.awaitingImportDecision":
    "Awaiting your decision before confirming the import.",
  "dashboard.noImportsAwaiting": "No statements awaiting review.",
  "dashboard.approvalOfTotal": "Out of {count}",
  "dashboard.awaitingAdminApproval": "Awaiting administrator approval.",
  "dashboard.noCampaignsAwaiting": "No campaigns awaiting approval.",
  "dashboard.trendsUnavailable": "Trends appear once enough snapshots are available.",
  "dashboard.quickImportsProcessing": "Statements processing",
  "dashboard.quickActiveCampaigns": "Active campaigns",
  "dashboard.quickFailedMessages": "Recently failed messages",
  "dashboard.quickUnknownMessages": "Recently unknown results",
  "dashboard.supportingMetrics": "Supporting metrics",
  "dashboard.needsAction": "Needs action",
  "dashboard.noPendingActions": "No pending actions",
  "dashboard.noPendingActionsDescription":
    "Statements needing review, campaigns awaiting approval, and messages needing follow-up appear here.",
  "dashboard.needsFollowUp": "Needs follow-up.",
  "dashboard.open": "Open",
  "dashboard.currencyTotals": "Totals by currency",
  "dashboard.comparedTo": "Compared with the last {period}",
  "dashboard.rising": "rising",
  "dashboard.falling": "falling",
  "dashboard.unchanged": "unchanged",

  // Action queue codes
  "queue.imports_awaiting_review.title": "Statements awaiting review",
  "queue.imports_awaiting_review.description":
    "Review imported records before confirming them.",
  "queue.imports_awaiting_review.action": "Review now",
  "queue.imports_processing.title": "Statements processing",
  "queue.imports_processing.description": "Results appear when processing finishes.",
  "queue.imports_processing.action": "Follow up",
  "queue.imports_failed.title": "Statements that failed processing",
  "queue.imports_failed.description":
    "Check the failure reason, then upload the statement again.",
  "queue.imports_failed.action": "View statements",
  "queue.campaigns_awaiting_approval.title": "Campaigns awaiting approval",
  "queue.campaigns_awaiting_approval.description":
    "Approve them or return them for review before processing starts.",
  "queue.campaigns_awaiting_approval.action": "View details",
  "queue.campaigns_active.title": "Campaigns processing",
  "queue.campaigns_active.description": "Their messages are still being processed.",
  "queue.campaigns_active.action": "View campaigns",
  "queue.messages_failed_recent.title": "Recently failed messages",
  "queue.messages_failed_recent.description":
    "Check each message's failure reason before creating a new campaign.",
  "queue.messages_failed_recent.action": "View messages",
  "queue.messages_unknown_recent.title": "Recently unknown results",
  "queue.messages_unknown_recent.description":
    "These need reconciliation with the provider and are not retried automatically.",
  "queue.messages_unknown_recent.action": "View messages",
  "queue.messages_reconciliation_required.title": "Messages needing reconciliation",
  "queue.messages_reconciliation_required.description":
    "Review them against the provider log before any decision.",
  "queue.messages_reconciliation_required.action": "View messages",

  // Recent activity
  "activity.title": "Recent activity",
  "activity.viewAll": "View all",
  "activity.caption": "Recent administrative activity, newest first",
  "activity.actionColumn": "Action",
  "activity.userColumn": "User",
  "activity.entityColumn": "Entity",
  "activity.statusColumn": "Status",
  "activity.datetimeColumn": "Date and time",
  "activity.emptyTitle": "No activity yet",
  "activity.emptyDescription":
    "Imports, campaigns, and messages appear here once work begins.",

  // Provider card
  "provider.title": "Messaging channel status",
  "provider.environment": "Development · mock provider",
  "provider.badge": "Mock",
  "provider.notice":
    "No real SMS is sent until G0/G4 approval. Test messages use a mock provider only.",
  "provider.channel": "Channel",
  "provider.channelValue": "Local SMS (simulated)",
  "provider.realSending": "Real sending",
  "provider.disabled": "Disabled",
  "provider.settings": "Messaging channel settings",

  // Severity pills
  "severity.urgent": "Urgent",
  "severity.followUp": "Needs attention",
  "severity.forReview": "For review",
} as const;

export type MessageKey = keyof typeof en;

const ar: Record<MessageKey, string> = {
  // Shell
  "shell.skipToContent": "تخطَّ إلى المحتوى",
  "shell.closeMenu": "إغلاق القائمة",
  "shell.openMenu": "فتح القائمة",
  "shell.primaryNav": "التنقل الرئيسي",
  "shell.notifications": "التنبيهات",
  "shell.logout": "تسجيل الخروج",
  "shell.brandFallback": "إدارة الأقساط",
  "shell.language": "اللغة",
  "shell.languageArabic": "العربية",
  "shell.languageEnglish": "English",
  "role.admin": "مدير النظام",
  "role.staff": "موظف إداري",

  // Navigation
  "nav.home": "الرئيسية",
  "nav.statements": "كشوف الأقساط",
  "nav.campaigns": "الحملات",
  "nav.messages": "سجل الرسائل",
  "nav.operations": "عمليات الرسائل",
  "nav.audit": "سجل العمليات",
  "nav.settings": "الإعدادات",

  // Dashboard page
  "dashboard.title": "الرئيسية",
  "dashboard.subtitle": "نظرة عامة على الوضع المالي وحالة التذكيرات.",
  "dashboard.refresh": "تحديث",
  "dashboard.upload": "رفع كشوف جديدة",
  "dashboard.forbiddenTitle": "لا تملك صلاحية عرض لوحة المعلومات.",
  "dashboard.forbiddenDescription":
    "تواصل مع مدير النظام إن كنت تحتاج الوصول إلى هذه الأرقام.",
  "dashboard.loading": "جارٍ تحميل لوحة المعلومات…",
  "dashboard.refreshing": "جارٍ تحديث بيانات اللوحة…",
  "dashboard.dataAsOf": "بيانات حتى",
  "dashboard.generatedAt": "آخر توليد",
  "dashboard.screenRefreshed": "حُدِّثت الشاشة",
  "dashboard.sessionExpired": "انتهت الجلسة. سجّل الدخول مرة أخرى.",
  "dashboard.signIn": "تسجيل الدخول",
  "dashboard.loadError": "تعذر تحميل لوحة المعلومات.",
  "dashboard.retry": "إعادة المحاولة",
  "dashboard.kpiSummary": "ملخص الأرقام",
  "dashboard.totalOutstanding": "إجمالي المستحقات",
  "dashboard.guardiansWithBalances": "أولياء الأمور المستحقون",
  "dashboard.importsAwaitingReview": "كشوف بانتظار المراجعة",
  "dashboard.campaignsAwaitingApproval": "حملات بانتظار الاعتماد",
  "dashboard.noOutstanding": "لا توجد أرصدة مستحقة مؤكدة.",
  "dashboard.totalsAcross": "عبر {count}",
  "dashboard.fromConfirmed": "من الكشوف المؤكدة.",
  "dashboard.guardiansHaveBalance": "لديهم رصيد متبقٍّ في الكشوف المؤكدة.",
  "dashboard.noGuardiansOwe": "لا أولياء أمور عليهم أرصدة مستحقة.",
  "dashboard.reviewOfTotal": "من أصل {count}",
  "dashboard.awaitingImportDecision": "بانتظار قرارك قبل تأكيد الاستيراد.",
  "dashboard.noImportsAwaiting": "لا كشوف بانتظار المراجعة.",
  "dashboard.approvalOfTotal": "من أصل {count}",
  "dashboard.awaitingAdminApproval": "بانتظار اعتماد مدير النظام.",
  "dashboard.noCampaignsAwaiting": "لا حملات بانتظار الاعتماد.",
  "dashboard.trendsUnavailable": "تظهر الاتجاهات بعد توفر لقطات كافية.",
  "dashboard.quickImportsProcessing": "كشوف قيد المعالجة",
  "dashboard.quickActiveCampaigns": "حملات نشطة",
  "dashboard.quickFailedMessages": "رسائل فشلت مؤخرًا",
  "dashboard.quickUnknownMessages": "نتائج غير معروفة مؤخرًا",
  "dashboard.supportingMetrics": "مؤشرات مساندة",
  "dashboard.needsAction": "يحتاج إلى إجراء",
  "dashboard.noPendingActions": "لا توجد إجراءات معلقة",
  "dashboard.noPendingActionsDescription":
    "ستظهر هنا الكشوف التي تحتاج إلى مراجعة، والحملات التي تنتظر الاعتماد، والرسائل التي تحتاج إلى متابعة.",
  "dashboard.needsFollowUp": "تحتاج متابعة.",
  "dashboard.open": "فتح",
  "dashboard.currencyTotals": "الإجماليات حسب العملة",
  "dashboard.comparedTo": "مقارنة بآخر {period}",
  "dashboard.rising": "ارتفاع",
  "dashboard.falling": "انخفاض",
  "dashboard.unchanged": "بدون تغيير",

  // Action queue codes
  "queue.imports_awaiting_review.title": "كشوف بانتظار المراجعة",
  "queue.imports_awaiting_review.description": "راجع السجلات المستوردة قبل تأكيدها.",
  "queue.imports_awaiting_review.action": "مراجعة الآن",
  "queue.imports_processing.title": "كشوف قيد المعالجة",
  "queue.imports_processing.description": "تظهر النتائج بعد انتهاء المعالجة.",
  "queue.imports_processing.action": "متابعة",
  "queue.imports_failed.title": "كشوف فشلت معالجتها",
  "queue.imports_failed.description": "راجع سبب الفشل ثم ارفع الكشف مرة أخرى.",
  "queue.imports_failed.action": "عرض الكشوف",
  "queue.campaigns_awaiting_approval.title": "حملات بانتظار الاعتماد",
  "queue.campaigns_awaiting_approval.description":
    "اعتمدها أو أعدها للمراجعة قبل بدء المعالجة.",
  "queue.campaigns_awaiting_approval.action": "عرض التفاصيل",
  "queue.campaigns_active.title": "حملات قيد المعالجة",
  "queue.campaigns_active.description": "لم تنتهِ معالجة رسائلها بعد.",
  "queue.campaigns_active.action": "عرض الحملات",
  "queue.messages_failed_recent.title": "رسائل فشلت مؤخرًا",
  "queue.messages_failed_recent.description":
    "راجع سبب الفشل في كل رسالة قبل إنشاء حملة جديدة.",
  "queue.messages_failed_recent.action": "عرض الرسائل",
  "queue.messages_unknown_recent.title": "نتائج غير معروفة مؤخرًا",
  "queue.messages_unknown_recent.description":
    "تحتاج مطابقة مع المزوّد، ولا تُعاد تلقائيًا.",
  "queue.messages_unknown_recent.action": "عرض الرسائل",
  "queue.messages_reconciliation_required.title": "رسائل تحتاج مطابقة",
  "queue.messages_reconciliation_required.description":
    "راجعها مع سجل المزوّد قبل أي قرار.",
  "queue.messages_reconciliation_required.action": "عرض الرسائل",

  // Recent activity
  "activity.title": "آخر النشاطات",
  "activity.viewAll": "عرض الكل",
  "activity.caption": "آخر النشاطات الإدارية، الأحدث أولًا",
  "activity.actionColumn": "العملية",
  "activity.userColumn": "المستخدم",
  "activity.entityColumn": "الكيان",
  "activity.statusColumn": "الحالة",
  "activity.datetimeColumn": "التاريخ والوقت",
  "activity.emptyTitle": "لا توجد نشاطات بعد",
  "activity.emptyDescription": "ستظهر هنا عمليات الاستيراد والحملات والرسائل بعد بدء العمل.",

  // Provider card
  "provider.title": "حالة قناة الرسائل",
  "provider.environment": "بيئة التطوير · مزوّد تجريبي",
  "provider.badge": "تجريبي",
  "provider.notice":
    "لا يوجد إرسال SMS حقيقي حتى اعتماد G0/G4. تُعالج رسائل الاختبار بمزوّد تجريبي فقط.",
  "provider.channel": "القناة",
  "provider.channelValue": "SMS محلي (محاكاة)",
  "provider.realSending": "الإرسال الفعلي",
  "provider.disabled": "غير مفعّل",
  "provider.settings": "إعدادات قناة الرسائل",

  // Severity pills
  "severity.urgent": "عاجل",
  "severity.followUp": "يحتاج متابعة",
  "severity.forReview": "للمتابعة",
};

const dictionaries: Record<Locale, Record<MessageKey, string>> = { ar, en };

/** Read a locale value defensively: only the two supported languages count. */
export function normalizeLocale(value: string | null | undefined): Locale | null {
  if (!value) return null;
  const base = value.toLowerCase().split("-")[0];
  if (base === "ar") return "ar";
  if (base === "en") return "en";
  return null;
}

export function localeTag(locale: Locale): string {
  return locale === "en" ? "en-US" : "ar-SY";
}

export type Vars = Record<string, string | number>;

/** Replace `{name}` placeholders in a translated string. */
export function interpolate(text: string, vars?: Vars): string {
  if (!vars) return text;
  let result = text;
  for (const [name, value] of Object.entries(vars)) {
    result = result.split(`{${name}}`).join(String(value));
  }
  return result;
}

/** Pick a per-locale value without a context lookup. */
export function pickCopy<T>(locale: Locale, ar: T, en: T): T {
  return locale === "en" ? en : ar;
}

/** True when a stored value contains Arabic-script letters. */
export function hasArabicText(value: string | null | undefined): boolean {
  return !!value && /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(value);
}

/**
 * Show a stored free-text value (school name, job title, currency symbol) in
 * Arabic mode as-is; in English mode, fall back to localized chrome instead
 * of leaking Arabic letters into English UI. Stored data itself is unchanged.
 */
export function storedTextForLocale(
  locale: Locale,
  value: string | null | undefined,
  fallback: string,
): string {
  const trimmed = value?.trim() ?? "";
  return trimmed && (locale === "ar" || !hasArabicText(trimmed)) ? trimmed : fallback;
}

type I18nValue = {
  locale: Locale;
  dir: "rtl" | "ltr";
  dateLocale: string;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey, vars?: Vars) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // English is the default interface language; Arabic is one tap away and the
  // choice is remembered per browser.
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const stored = normalizeLocale(window.localStorage.getItem(STORAGE_KEY));
      if (stored) setLocaleState(stored);
    } catch {
      // Storage can be unavailable (private mode); the default remains.
    }
  }, []);

  useEffect(() => {
    // Direction is a document-level concern; page titles stay with the route
    // that owns them so navigation metadata is never overwritten.
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Persisting the choice is best-effort; the current session still works.
    }
  }, []);

  const t = useCallback(
    (key: MessageKey, vars?: Vars) => {
      const text = dictionaries[locale][key] ?? dictionaries.ar[key] ?? key;
      return interpolate(text, vars);
    },
    [locale],
  );

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      dir: locale === "ar" ? "rtl" : "ltr",
      dateLocale: localeTag(locale),
      setLocale,
      t,
    }),
    [locale, setLocale, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error("useI18n must be used inside <LanguageProvider>.");
  }
  return value;
}
