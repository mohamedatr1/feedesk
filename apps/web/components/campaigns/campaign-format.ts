import { apiErrorMessage, ApiError } from "@/lib/api";
import type { Locale } from "@/lib/i18n";

type Tone = "neutral" | "green" | "amber" | "red";

export type CampaignStatusMetaEntry = {
  label: string;
  tone: Tone;
  tabLabel: string;
  meaning: string;
};

const META_AR: Record<string, CampaignStatusMetaEntry> = {
  draft: {
    label: "مسودة",
    tone: "neutral",
    tabLabel: "مسودة",
    meaning: "لم تُرسل للاعتماد",
  },
  awaiting_approval: {
    label: "بانتظار الاعتماد",
    tone: "amber",
    tabLabel: "بانتظار الاعتماد",
    meaning: "بانتظار اعتماد مدير النظام",
  },
  approved: {
    label: "معتمدة",
    tone: "green",
    tabLabel: "معتمدة",
    meaning: "لم تبدأ معالجة الرسائل",
  },
  sending: {
    label: "قيد المعالجة",
    tone: "amber",
    tabLabel: "قيد المعالجة",
    meaning: "بدأت معالجة الرسائل ولم تنتهِ",
  },
  completed: {
    label: "اكتملت المعالجة",
    tone: "green",
    tabLabel: "اكتملت المعالجة",
    meaning: "انتهت معالجة كل الرسائل",
  },
  completed_with_errors: {
    label: "اكتملت مع أخطاء",
    tone: "amber",
    tabLabel: "اكتملت مع أخطاء",
    meaning: "انتهت المعالجة، وبعض الرسائل فشلت أو نتيجتها غير معروفة",
  },
  failed: {
    label: "فشلت المعالجة",
    tone: "red",
    tabLabel: "فشلت المعالجة",
    meaning: "فشلت كل محاولات الإرسال",
  },
  cancelled: {
    label: "ملغاة",
    tone: "neutral",
    tabLabel: "ملغاة",
    meaning: "أُلغيت الحملة",
  },
};

const META_EN: Record<string, CampaignStatusMetaEntry> = {
  draft: {
    label: "Draft",
    tone: "neutral",
    tabLabel: "Draft",
    meaning: "Not yet submitted for approval",
  },
  awaiting_approval: {
    label: "Awaiting approval",
    tone: "amber",
    tabLabel: "Awaiting approval",
    meaning: "Awaiting system administrator approval",
  },
  approved: {
    label: "Approved",
    tone: "green",
    tabLabel: "Approved",
    meaning: "Message processing has not started",
  },
  sending: {
    label: "Processing",
    tone: "amber",
    tabLabel: "Processing",
    meaning: "Message processing has started but has not finished",
  },
  completed: {
    label: "Processing complete",
    tone: "green",
    tabLabel: "Processing complete",
    meaning: "All messages have been processed",
  },
  completed_with_errors: {
    label: "Completed with errors",
    tone: "amber",
    tabLabel: "Completed with errors",
    meaning: "Processing finished, but some messages failed or have an unknown result",
  },
  failed: {
    label: "Processing failed",
    tone: "red",
    tabLabel: "Processing failed",
    meaning: "All send attempts failed",
  },
  cancelled: {
    label: "Cancelled",
    tone: "neutral",
    tabLabel: "Cancelled",
    meaning: "The campaign was cancelled",
  },
};

/** Locale-aware status labels, tones, and meanings. */
export function campaignStatusMeta(
  locale: Locale,
): Record<string, CampaignStatusMetaEntry> {
  return locale === "en" ? META_EN : META_AR;
}

/** Campaigns whose messages have moved past the M3 "nothing sent" boundary. */
export const PROCESSING_CAMPAIGN_STATUSES = [
  "sending",
  "completed",
  "completed_with_errors",
  "failed",
] as const;

export function isProcessingCampaignStatus(status: string): boolean {
  return (PROCESSING_CAMPAIGN_STATUSES as readonly string[]).includes(status);
}

export function campaignStatusMeaning(status: string, locale: Locale): string {
  return campaignStatusMeta(locale)[status]?.meaning ?? "—";
}

/**
 * M3 filter tabs and count probes. The four M4 derived statuses render in rows
 * and on the results page, but deliberately do not add tabs to the M3 layout.
 */
export const CAMPAIGN_STATUSES = [
  "draft",
  "awaiting_approval",
  "approved",
  "cancelled",
] as const;

export function campaignStatusLabel(status: string, locale: Locale): string {
  return campaignStatusMeta(locale)[status]?.label ?? "—";
}

type Notice = { code: string; message_ar: string };

const EXCLUSION_HINTS_AR: Record<string, string> = {
  ZERO_BALANCE: "لا يوجد مبلغ متبقٍّ على هذا السجل.",
  NEGATIVE_BALANCE: "يحتاج السجل إلى مراجعة مالية قبل التذكير.",
  MISSING_CURRENCY: "صحّح العملة في كشف جديد مؤكد ثم أنشئ حملة.",
  MISSING_PHONE: "أضف رقم ولي الأمر في كشف جديد مؤكد ثم أنشئ حملة.",
  INVALID_PHONE: "صحّح الرقم بصيغة دولية تبدأ بـ +963 في كشف جديد مؤكد.",
  GUARDIAN_INACTIVE: "أعد تفعيل الحساب قبل إنشاء حملة جديدة.",
};

const EXCLUSION_HINTS_EN: Record<string, string> = {
  ZERO_BALANCE: "This record has no remaining amount.",
  NEGATIVE_BALANCE: "This record needs financial review before a reminder.",
  MISSING_CURRENCY:
    "Fix the currency in a newly confirmed statement, then create a campaign.",
  MISSING_PHONE:
    "Add the guardian's phone in a newly confirmed statement, then create a campaign.",
  INVALID_PHONE:
    "Fix the number to an international format starting with +963 in a newly confirmed statement.",
  GUARDIAN_INACTIVE: "Reactivate the account before creating a new campaign.",
};

/** A short, truthful next step for an exclusion code. */
export function exclusionHint(code: string, locale: Locale): string {
  return (locale === "en" ? EXCLUSION_HINTS_EN : EXCLUSION_HINTS_AR)[code] ?? "";
}

const BLOCKING_HINTS_AR: Record<string, string> = {
  NO_ELIGIBLE_RECIPIENTS:
    "لا يوجد ولي أمر مؤهل في هذا الكشف. راجع السجلات المستثناة أدناه.",
  TEMPLATE_INACTIVE: "القالب المستخدم لم يعد نشطًا.",
  TEMPLATE_NOT_FOUND: "لم نجد القالب المستخدم في هذه الحملة.",
  UNRESOLVED_VARIABLES: "قالب الرسالة يحتوي متغيرات غير معروفة.",
};

const BLOCKING_HINTS_EN: Record<string, string> = {
  NO_ELIGIBLE_RECIPIENTS:
    "There are no eligible guardians in this statement. Review the excluded records below.",
  TEMPLATE_INACTIVE: "The selected template is no longer active.",
  TEMPLATE_NOT_FOUND: "We could not find the template used by this campaign.",
  UNRESOLVED_VARIABLES: "The message template contains unknown variables.",
};

/** The fix line shown next to a campaign-level blocking reason. */
export function blockingHint(code: string, locale: Locale): string {
  return (locale === "en" ? BLOCKING_HINTS_EN : BLOCKING_HINTS_AR)[code] ?? "";
}

/**
 * API notices carry `message_ar` only. English reads from this map by code;
 * Arabic keeps the backend text so nothing is rewritten server-side.
 */
const NOTICE_AR: Record<string, string> = {
  ZERO_BALANCE: "لا يوجد رصيد متبقٍ مستحق.",
  NEGATIVE_BALANCE: "الرصيد المتبقي سالب ولا يمكن تذكير ولي الأمر به.",
  MISSING_CURRENCY: "عملة الرصيد غير محددة.",
  MISSING_PHONE: "لا يوجد رقم هاتف صالح.",
  INVALID_PHONE: "رقم الهاتف غير صالح.",
  GUARDIAN_INACTIVE: "حساب ولي الأمر غير نشط.",
  SHARED_PHONE: "رقم هاتف مشترك بين أكثر من ولي أمر.",
  UNRESOLVED_VARIABLES:
    "قالب الرسالة يحتوي متغيرات غير معروفة أو قيمًا مطلوبة غير متاحة.",
  TEMPLATE_INACTIVE: "قالب الرسالة غير مفعّل.",
  TEMPLATE_NOT_FOUND: "قالب الرسالة غير موجود.",
  NO_ELIGIBLE_RECIPIENTS: "لا يوجد مستلمون مؤهلون في هذا الاستيراد.",
  IMPORT_NOT_CONFIRMED: "يجب اختيار استيراد مؤكد.",
  NO_ACTIVE_TEMPLATE: "لا يوجد قالب رسائل نشط باللغة العربية.",
  WARNINGS_UNACKNOWLEDGED: "يجب تأكيد التحذيرات قبل الاعتماد.",
  CAMPAIGN_CHANGED: "تم تعديل الحملة من جلسة أخرى. أعد تحميل البيانات.",
};

const NOTICE_EN: Record<string, string> = {
  ZERO_BALANCE: "No remaining balance is due.",
  NEGATIVE_BALANCE: "The remaining balance is negative and the guardian cannot be reminded.",
  MISSING_CURRENCY: "The balance currency is not set.",
  MISSING_PHONE: "No valid phone number.",
  INVALID_PHONE: "The phone number is invalid.",
  GUARDIAN_INACTIVE: "The guardian account is inactive.",
  SHARED_PHONE: "The phone number is shared by more than one guardian.",
  UNRESOLVED_VARIABLES:
    "The message template contains unknown variables or unavailable required values.",
  TEMPLATE_INACTIVE: "The message template is not active.",
  TEMPLATE_NOT_FOUND: "The message template was not found.",
  NO_ELIGIBLE_RECIPIENTS: "No eligible recipients in this import.",
  IMPORT_NOT_CONFIRMED: "A confirmed import must be selected.",
  NO_ACTIVE_TEMPLATE: "There is no active message template.",
  WARNINGS_UNACKNOWLEDGED: "Warnings must be acknowledged before approval.",
  CAMPAIGN_CHANGED: "The campaign was changed from another session. Reload the data.",
};

/** Locale-aware text for an API notice; English never falls back to Arabic. */
export function noticeText(locale: Locale, notice: Notice): string {
  if (locale === "en") return NOTICE_EN[notice.code] ?? notice.code;
  return notice.message_ar || NOTICE_AR[notice.code] || notice.code;
}

export function shortenHash(hash: string): string {
  if (hash.length <= 12) return hash;
  return `${hash.slice(0, 6)}…${hash.slice(-4)}`;
}

export function errorText(
  err: unknown,
  locale: Locale,
  fallback: { ar: string; en: string },
): string {
  return apiErrorMessage(err, locale, fallback);
}

/**
 * A 409 from submit/approve/cancel means another session changed the
 * campaign. The UI refetches and asks the reader to look again.
 */
export function isStaleView(err: unknown): boolean {
  if (!(err instanceof ApiError)) return false;
  if (err.status === 409) return true;
  return ["CAMPAIGN_CHANGED", "REVISION_CONFLICT"].includes(err.code);
}

const STALE_VIEW_AR = {
  message:
    "تغيّرت الحملة منذ فتحها. حُدِّثت الصفحة؛ راجع البيانات ثم أعد المحاولة.",
};
const STALE_VIEW_EN = {
  message:
    "The campaign changed since you opened it. The page was refreshed; review the data and try again.",
};

export function staleViewMessage(locale: Locale): string {
  return locale === "en" ? STALE_VIEW_EN.message : STALE_VIEW_AR.message;
}

export function isNoticeList(value: unknown): value is Array<{ code: string }> {
  return Array.isArray(value);
}
