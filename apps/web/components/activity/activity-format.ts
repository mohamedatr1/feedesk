import type { Locale } from "@/lib/i18n";

export type ActivityTone = "neutral" | "amber" | "green" | "red";

/**
 * One vocabulary for activity rows, shared by the dashboard and the audit log.
 * An action missing from this map is rendered as its raw code, never as a
 * guessed sentence.
 */
const ACTION_LABELS_AR: Record<string, string> = {
  "auth.login": "تسجيل دخول",
  "auth.logout": "تسجيل خروج",
  "auth.login_failed": "محاولة دخول فاشلة",
  "auth.login_blocked": "دخول محظور",
  "auth.password_change": "تغيير كلمة المرور",
  "user.create": "إنشاء مستخدم",
  "user.update": "تعديل مستخدم",
  "user.password_reset": "إعادة تعيين كلمة المرور",
  "settings.update": "تعديل الإعدادات",
  "file.download": "تنزيل ملف",
  "file.upload": "رفع ملف",
  "import.upload": "رفع كشف أقساط",
  "import.process": "معالجة كشف أقساط",
  "import.row_update": "تعديل سجل مستورد",
  "import.confirm": "تأكيد كشف أقساط",
  "import.cancel": "إلغاء كشف أقساط",
  "campaign.create": "إنشاء حملة تذكير",
  "campaign.update": "تعديل حملة تذكير",
  "campaign.preview": "معاينة حملة تذكير",
  "campaign.submit": "إرسال حملة للاعتماد",
  "campaign.approve": "اعتماد حملة تذكير",
  "campaign.cancel": "إلغاء حملة تذكير",
  "template.create": "إنشاء قالب رسالة",
  "template.update": "تعديل قالب رسالة",
  "template.activate": "تفعيل قالب رسالة",
  "message.update": "تحديث حالة رسالة",
  "message.send": "محاولة إرسال رسالة",
  "provider.credential_update": "تحديث بيانات اعتماد المزوّد",
  "provider.credential_revoke": "إلغاء بيانات اعتماد المزوّد",
  "provider.test_send": "إرسال اختباري",
};

const ACTION_LABELS_EN: Record<string, string> = {
  "auth.login": "Sign in",
  "auth.logout": "Sign out",
  "auth.login_failed": "Failed sign-in attempt",
  "auth.login_blocked": "Blocked sign-in",
  "auth.password_change": "Password change",
  "user.create": "User created",
  "user.update": "User updated",
  "user.password_reset": "Password reset",
  "settings.update": "Settings updated",
  "file.download": "File downloaded",
  "file.upload": "File uploaded",
  "import.upload": "Statement uploaded",
  "import.process": "Statement processed",
  "import.row_update": "Imported row updated",
  "import.confirm": "Statement confirmed",
  "import.cancel": "Statement cancelled",
  "campaign.create": "Reminder campaign created",
  "campaign.update": "Reminder campaign updated",
  "campaign.preview": "Reminder campaign previewed",
  "campaign.submit": "Campaign submitted for approval",
  "campaign.approve": "Reminder campaign approved",
  "campaign.cancel": "Reminder campaign cancelled",
  "template.create": "Message template created",
  "template.update": "Message template updated",
  "template.activate": "Message template activated",
  "message.update": "Message status updated",
  "message.send": "Message send attempt",
  "provider.credential_update": "Provider credential updated",
  "provider.credential_revoke": "Provider credential revoked",
  "provider.test_send": "Test message sent",
};

export function activityActionLabel(action: string, locale: Locale = "ar"): string | null {
  const labels = locale === "en" ? ACTION_LABELS_EN : ACTION_LABELS_AR;
  return labels[action] ?? null;
}

const ENTITY_LABELS_AR: Record<string, string> = {
  user: "مستخدم",
  auth: "جلسة",
  school_settings: "إعدادات المدرسة",
  source_file: "ملف مصدر",
  import: "كشف أقساط",
  import_batch: "كشف أقساط",
  campaign: "حملة تذكير",
  message: "رسالة",
  message_job: "مهمة إرسال",
  template: "قالب رسالة",
  fee_balance: "سجل قسط",
  guardian: "ولي أمر",
  student: "طالب",
  provider_credential: "بيانات اعتماد المزوّد",
};

const ENTITY_LABELS_EN: Record<string, string> = {
  user: "User",
  auth: "Session",
  school_settings: "School settings",
  source_file: "Source file",
  import: "Statement",
  import_batch: "Statement",
  campaign: "Reminder campaign",
  message: "Message",
  message_job: "Send job",
  template: "Message template",
  fee_balance: "Fee record",
  guardian: "Guardian",
  student: "Student",
  provider_credential: "Provider credential",
};

export function activityEntityLabel(entityType: string, locale: Locale = "ar"): string {
  if (!entityType) return "—";
  const labels = locale === "en" ? ENTITY_LABELS_EN : ENTITY_LABELS_AR;
  return labels[entityType] ?? entityType;
}

const ACTIVITY_STATUS_META_AR: Record<string, { label: string; tone: ActivityTone }> = {
  completed: { label: "مكتملة", tone: "green" },
  complete: { label: "مكتملة", tone: "green" },
  success: { label: "ناجحة", tone: "green" },
  successful: { label: "ناجحة", tone: "green" },
  ok: { label: "ناجحة", tone: "green" },
  succeeded: { label: "ناجحة", tone: "green" },
  done: { label: "مكتملة", tone: "green" },
  sent: { label: "أُرسلت", tone: "green" },
  delivered: { label: "تم التسليم", tone: "green" },
  pending: { label: "معلّقة", tone: "amber" },
  queued: { label: "في الانتظار", tone: "amber" },
  processing: { label: "قيد التنفيذ", tone: "amber" },
  running: { label: "قيد التنفيذ", tone: "amber" },
  unknown: { label: "غير معروفة", tone: "amber" },
  failed: { label: "فاشلة", tone: "red" },
  error: { label: "فاشلة", tone: "red" },
  cancelled: { label: "ملغاة", tone: "neutral" },
  canceled: { label: "ملغاة", tone: "neutral" },
};

const ACTIVITY_STATUS_META_EN: Record<string, { label: string; tone: ActivityTone }> = {
  completed: { label: "Completed", tone: "green" },
  complete: { label: "Completed", tone: "green" },
  success: { label: "Succeeded", tone: "green" },
  successful: { label: "Succeeded", tone: "green" },
  ok: { label: "Succeeded", tone: "green" },
  succeeded: { label: "Succeeded", tone: "green" },
  done: { label: "Completed", tone: "green" },
  sent: { label: "Sent", tone: "green" },
  delivered: { label: "Delivered", tone: "green" },
  pending: { label: "Pending", tone: "amber" },
  queued: { label: "Queued", tone: "amber" },
  processing: { label: "In progress", tone: "amber" },
  running: { label: "In progress", tone: "amber" },
  unknown: { label: "Unknown", tone: "amber" },
  failed: { label: "Failed", tone: "red" },
  error: { label: "Failed", tone: "red" },
  cancelled: { label: "Cancelled", tone: "neutral" },
  canceled: { label: "Cancelled", tone: "neutral" },
};

export function activityStatusMeta(
  status: string,
  locale: Locale = "ar",
): { label: string; tone: ActivityTone } | null {
  const value = (status ?? "").trim();
  if (!value) return null;
  const labels = locale === "en" ? ACTIVITY_STATUS_META_EN : ACTIVITY_STATUS_META_AR;
  return labels[value] ?? labels[value.toLowerCase()] ?? null;
}

/** Short, stable identifier for tables; full ids stay in the audit log. */
export function shortId(value: string | null | undefined, length = 8): string | null {
  if (!value) return null;
  return value.slice(0, length);
}
