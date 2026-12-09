"use client";

import { useI18n, type Locale } from "@/lib/i18n";

/**
 * Message-operations copy.
 *
 * `ar` is the source text; `en` is type-checked against its keys so a new
 * string cannot ship in only one language. Job-status vocabulary lives here
 * too: `ops-format.ts` only attaches tones to these labels.
 */
const ar = {
  // Page shell
  title: "عمليات الرسائل",
  subtitle: "مراقبة طابور المعالجة ومطابقة نتائج المزوّد.",
  subtitleLive:
    "مراقبة طابور المعالجة ومطابقة نتائج المزوّد. الأرقام تُحدَّث يدويًا عند الطلب.",
  forbiddenTitle: "لا تملك صلاحية عرض عمليات الرسائل.",
  forbiddenDescription:
    "هذه الشاشة مخصصة لمدير النظام. تواصل مع مدير النظام إن كنت تحتاج الوصول.",
  backToHome: "العودة إلى الرئيسية",
  refresh: "تحديث",
  updating: "جارٍ تحديث البيانات…",
  serverDataAt: "بيانات الخادم عند {time}",
  screenRefreshed: "حُدِّثت الشاشة {time}",
  sessionExpired: "انتهت الجلسة. سجّل الدخول مرة أخرى.",
  signIn: "تسجيل الدخول",
  summaryLoadFailed: "تعذر تحميل ملخص العمليات.",
  dueLoadFailed: "تعذر تحميل المهام المستحقة.",
  staleLoadFailed: "تعذر تحميل الاستحواذات المتأخرة.",
  unknownLoadFailed: "تعذر تحميل النتائج غير المعروفة.",
  failedLoadFailed: "تعذر تحميل الرسائل الفاشلة.",
  privacyNote:
    "تعرض هذه الشاشة أرقام هواتف مقنّعة فقط، ولا تعرض نصوص الرسائل أو بيانات الاعتماد أو رموز الاستحواذ.",

  // Queue section
  queueTitle: "الطابور الآن",
  queueSubtitle: "مهام الإرسال المجدولة وحالة الاستحواذ عليها.",
  oldestPending: "أقدم مهمة منتظرة {time}",
  nextAttempt: "أقرب محاولة {time}",
  nothing: "لا شيء",
  campaignsSending: "حملات قيد المعالجة {count}",
  jobStatusDistribution: "توزيع حالات المهام:",
  pendingLabel: "بانتظار المعالجة",
  pendingHintNone: "لا مهام بانتظار المعالجة.",
  pendingHintSome: "مهام لم يبدأ تنفيذها بعد.",
  claimedLabel: "قيد المعالجة الآن",
  claimedHintNone: "لا مهام قيد التنفيذ.",
  claimedHintSome: "مهام يحتفظ بها عامل تنفيذ.",
  retryLabel: "بانتظار إعادة محاولة",
  retryHintNone: "لا إعادات مجدولة.",
  retryHintSome: "ستُعاد تلقائيًا حسب جدول الخادم.",
  dueNowLabel: "مستحقة الآن",
  dueNowHintNone: "لا مهام تجاوزت موعدها.",
  dueNowHintSome: "حان موعدها ولم تُلتقط بعد.",
  staleLabel: "استحواذات متأخرة",
  staleHintNone: "لا استحواذات متأخرة.",
  staleHintSome: "تجاوزت مهلة الاستحواذ دون نبض.",

  // Outcomes section
  outcomesTitle: "نتائج الرسائل",
  outcomesSubtitle:
    "ما يحتاج متابعة بشرية فقط؛ الحالات المؤكدة تُترك لسجل الرسائل.",
  totalMessages: "إجمالي الرسائل المسجّلة {count}",
  failedLabel: "فشل الإرسال",
  failedHintNone: "لا رسائل فاشلة.",
  failedHintSome: "لم يقبلها المزوّد. راجع السبب قبل إنشاء حملة جديدة.",
  unknownLabel: "نتيجة غير معروفة",
  unknownHintNone: "لا نتائج غير معروفة.",
  unknownHintSome: "لم نتأكد من الوصول. لا تُعاد تلقائيًا.",
  reconciliationLabel: "تحتاج مطابقة",
  reconciliationHintNone: "لا شيء يحتاج مطابقة.",
  reconciliationHintSome: "تُطابق يدويًا مع سجل المزوّد قبل أي قرار.",
  providerEventsLabel: "أحداث المزوّد غير المعالَجة",
  lastProviderEvent: "آخر حدث من المزوّد {time}",
  noProviderEvent: "لم يصل أي حدث من المزوّد بعد.",
  viewInLog: "عرض في سجل الرسائل",
  unknownWarningStrong: "النتيجة غير المعروفة ليست فشلًا. ",
  unknownWarningBody:
    "قد تكون الرسالة وصلت فعلًا. لذلك لا تُعاد تلقائيًا ولا يدويًا، وتحتاج مطابقة مع سجل المزوّد قبل أي قرار.",

  // Jobs tables
  jobsDueTitle: "مهام مستحقة الآن",
  jobsDueDescription:
    "مواعيدها حان ولم تُلتقط بعد. تظهر هنا حتى يعالجها عامل التنفيذ.",
  jobsDueEmptyTitle: "لا توجد مهام مستحقة",
  jobsDueEmptyDescription: "كل المهام المجدولة لم يحن موعدها بعد.",
  jobsStaleTitle: "استحواذات متأخرة",
  jobsStaleDescription:
    "مهام التقطها عامل تنفيذ وتجاوزت مهلة الاستحواذ دون نبض.",
  jobsStaleEmptyTitle: "لا توجد استحواذات متأخرة",
  jobsStaleEmptyDescription:
    "لا مهام معلّقة تجاوزت مهلة الاستحواذ في هذه اللحظة.",

  // Review section
  reviewSectionAria: "قوائم تحتاج مراجعة",
  reviewTitle: "تحتاج مراجعة",
  reviewSubtitle: "قائمتان منفصلتان: نتيجة غير معروفة، وفشل إرسال مؤكد.",

  // Footer links
  navMessages: "سجل الرسائل",
  navUnknown: "الرسائل غير المعروفة",
  navCampaigns: "الحملات",
  navAudit: "سجل العمليات",

  // Shared list chrome
  listLoadFailed: "تعذر تحميل هذه القائمة.",
  retry: "إعادة المحاولة",
  viewAll: "عرض الكل",
  view: "عرض",
  viewMessage: "عرض الرسالة",
  viewMessageAria: "عرض رسالة {guardian}",
  viewMessageInCampaignAria: "عرض رسالة {guardian} في حملة {campaign}",
  recipientFallback: "مستلم",
  itemLabelJob: "مهمة",
  itemLabelMessage: "رسالة",

  // Jobs table
  jobsTableCaption:
    "{title}. كل صف يعرض المستلم والحملة والحالة و{timeColumn} وآخر خطأ.",
  timeColumnNextAttempt: "أقرب موعد",
  timeColumnClaimTimeout: "مهلة الاستحواذ",
  recipientHeader: "المستلم",
  statusHeader: "الحالة",
  nextAttemptHeader: "أقرب محاولة",
  claimTimeoutHeader: "مهلة الاستحواذ",
  lastErrorHeader: "آخر خطأ",
  actionsHeader: "الإجراءات",
  campaignPrefix: "الحملة:",
  pastDue: "تجاوزت الموعد",
  leaseExpired: "انتهت المهلة",
  lastUpdatedInline: "آخر تحديث {time}",
  lastHeartbeatInline: "آخر نبض {time}",
  heartbeatNotRecorded: "غير مسجّل",

  // Issues panel
  unknownPanelTitle: "نتيجة غير معروفة",
  unknownPanelDescription:
    "لم نتأكد هل وصلت هذه الرسائل. قد تكون وصلت، لذلك لا تُعاد تلقائيًا ولا يدويًا.",
  failedPanelTitle: "فشل الإرسال",
  failedPanelDescription:
    "لم يقبل المزوّد هذه الرسائل. راجع السبب في كل رسالة ثم أنشئ حملة جديدة بعد تصحيح البيانات.",
  unknownManualNotice:
    "المطابقة تكون يدويًا مع سجل المزوّد. لا يوجد إرسال أو إعادة إرسال من هذه الشاشة.",
  emptyUnknownTitle: "لا توجد نتائج غير معروفة",
  emptyUnknownDescription: "كل الرسائل لها نتيجة واضحة من المزوّد.",
  emptyFailedTitle: "لا توجد رسائل فاشلة",
  emptyFailedDescription: "لم يُسجَّل فشل إرسال في هذه اللحظة.",
  noProviderReply: "لا يوجد رد واضح من المزوّد.",
  noFailureReason: "لم يُسجَّل سبب للفشل.",
  reconciliationPill: "تحتاج مطابقة",
  retryExhaustedPill: "استُنفدت المحاولات",

  // Provider strip
  providerTitle: "مزوّد الرسائل",
  configured: "مهيّأ",
  notConfigured: "غير مهيّأ",
  credentialSource: "مصدر بيانات الاعتماد",
  keyVersion: "إصدار المفتاح",
  keyHidden: "المفتاح نفسه لا يظهر في هذه الشاشة.",
  credentialLoadFailedStrong: "تعذر تحميل بيانات الاعتماد. ",
  notConfiguredNotice:
    "لم تُضبط بيانات اعتماد المزوّد بعد، لذا لا تُرسل رسائل.",
  credentialsInSettings: "بيانات الاعتماد في الإعدادات",
  credentialEnv: "متغيرات البيئة",
  credentialDatabase: "قاعدة البيانات",
  credentialFile: "ملف الإعدادات",
  credentialVault: "خزنة الأسرار",
  credentialNone: "لا يوجد",

  // Job statuses
  jobPendingLabel: "بانتظار المعالجة",
  jobPendingMeaning: "لم يبدأ تنفيذ المهمة بعد.",
  jobClaimedLabel: "قيد المعالجة الآن",
  jobClaimedMeaning: "التقطها عامل تنفيذ ولم تنتهِ بعد.",
  jobRetryLabel: "بانتظار إعادة محاولة",
  jobRetryMeaning: "جدول الخادم محاولة أخرى لهذه المهمة.",
  jobDoneLabel: "انتهت المعالجة",
  jobDoneMeaning: "اكتملت المهمة.",
  jobFailedLabel: "فشلت المعالجة",
  jobFailedMeaning: "استنفدت المهمة محاولاتها.",
  jobCancelledLabel: "ملغاة",
  jobCancelledMeaning: "أُلغيت مع الحملة.",

  // Attempt counts
  attemptsNone: "بدون محاولات",
  attemptsOne: "محاولة واحدة",
  attemptsTwo: "محاولتان",
  attemptsFew: "{count} محاولات",
  attemptsMany: "{count} محاولة",
};

const en: Record<keyof typeof ar, string> = {
  // Page shell
  title: "Message operations",
  subtitle: "Monitor the processing queue and reconcile provider results.",
  subtitleLive:
    "Monitor the processing queue and reconcile provider results. Figures refresh manually on request.",
  forbiddenTitle: "You do not have permission to view message operations.",
  forbiddenDescription:
    "This screen is for the system administrator. Contact your administrator if you need access.",
  backToHome: "Back to the dashboard",
  refresh: "Refresh",
  updating: "Updating data…",
  serverDataAt: "Server data as of {time}",
  screenRefreshed: "screen refreshed {time}",
  sessionExpired: "Your session has expired. Sign in again.",
  signIn: "Sign in",
  summaryLoadFailed: "Could not load the operations summary.",
  dueLoadFailed: "Could not load the due jobs.",
  staleLoadFailed: "Could not load the stale claims.",
  unknownLoadFailed: "Could not load the unknown results.",
  failedLoadFailed: "Could not load the failed messages.",
  privacyNote:
    "This screen shows masked phone numbers only; it never shows message text, credentials, or claim tokens.",

  queueTitle: "Queue now",
  queueSubtitle: "Scheduled send jobs and their claim state.",
  oldestPending: "Oldest pending job {time}",
  nextAttempt: "next attempt {time}",
  nothing: "nothing",
  campaignsSending: "Campaigns processing {count}",
  jobStatusDistribution: "Job status distribution:",
  pendingLabel: "Pending processing",
  pendingHintNone: "No jobs pending processing.",
  pendingHintSome: "Jobs that have not started yet.",
  claimedLabel: "Processing now",
  claimedHintNone: "No jobs in progress.",
  claimedHintSome: "Jobs currently held by a worker.",
  retryLabel: "Awaiting retry",
  retryHintNone: "No scheduled retries.",
  retryHintSome: "Retried automatically on the server schedule.",
  dueNowLabel: "Due now",
  dueNowHintNone: "No jobs are past their due time.",
  dueNowHintSome: "Their time is due and they have not been claimed yet.",
  staleLabel: "Stale claims",
  staleHintNone: "No stale claims.",
  staleHintSome: "Claimed past the claim timeout without a heartbeat.",

  outcomesTitle: "Message results",
  outcomesSubtitle:
    "Only what needs human follow-up; confirmed states are left to the message log.",
  totalMessages: "Total recorded messages {count}",
  failedLabel: "Sending failed",
  failedHintNone: "No failed messages.",
  failedHintSome:
    "The provider did not accept them. Check the cause before creating a new campaign.",
  unknownLabel: "Unknown result",
  unknownHintNone: "No unknown results.",
  unknownHintSome: "We could not confirm delivery. They are not retried automatically.",
  reconciliationLabel: "Needs reconciliation",
  reconciliationHintNone: "Nothing needs reconciliation.",
  reconciliationHintSome:
    "Reconciled manually against the provider log before any decision.",
  providerEventsLabel: "Unprocessed provider events",
  lastProviderEvent: "Last provider event {time}",
  noProviderEvent: "No provider event has arrived yet.",
  viewInLog: "View in the message log",
  unknownWarningStrong: "An unknown result is not a failure. ",
  unknownWarningBody:
    "The message may have arrived. It is therefore not retried automatically or manually, and needs reconciliation with the provider log before any decision.",

  jobsDueTitle: "Jobs due now",
  jobsDueDescription:
    "Their due time has passed and they have not been claimed yet. They stay here until a worker processes them.",
  jobsDueEmptyTitle: "No jobs due",
  jobsDueEmptyDescription: "No scheduled job is due yet.",
  jobsStaleTitle: "Stale claims",
  jobsStaleDescription:
    "Jobs claimed by a worker past the claim timeout without a heartbeat.",
  jobsStaleEmptyTitle: "No stale claims",
  jobsStaleEmptyDescription:
    "No claimed jobs are past the claim timeout right now.",

  reviewSectionAria: "Lists that need review",
  reviewTitle: "Needs review",
  reviewSubtitle: "Two separate lists: an unknown result, and a confirmed send failure.",

  navMessages: "Message log",
  navUnknown: "Unknown messages",
  navCampaigns: "Campaigns",
  navAudit: "Audit log",

  listLoadFailed: "Could not load this list.",
  retry: "Try again",
  viewAll: "View all",
  view: "View",
  viewMessage: "View message",
  viewMessageAria: "View the message to {guardian}",
  viewMessageInCampaignAria: "View the message to {guardian} in campaign {campaign}",
  recipientFallback: "recipient",
  itemLabelJob: "job",
  itemLabelMessage: "message",

  jobsTableCaption:
    "{title}. Each row shows the recipient, campaign, status, {timeColumn} and last error.",
  timeColumnNextAttempt: "next attempt",
  timeColumnClaimTimeout: "claim timeout",
  recipientHeader: "Recipient",
  statusHeader: "Status",
  nextAttemptHeader: "Next attempt",
  claimTimeoutHeader: "Claim timeout",
  lastErrorHeader: "Last error",
  actionsHeader: "Actions",
  campaignPrefix: "Campaign:",
  pastDue: "Past due",
  leaseExpired: "Timed out",
  lastUpdatedInline: "last updated {time}",
  lastHeartbeatInline: "last heartbeat {time}",
  heartbeatNotRecorded: "not recorded",

  unknownPanelTitle: "Unknown result",
  unknownPanelDescription:
    "We could not confirm whether these messages arrived. They may have arrived, so they are not retried automatically or manually.",
  failedPanelTitle: "Sending failed",
  failedPanelDescription:
    "The provider did not accept these messages. Check the cause on each message, then create a new campaign after correcting the data.",
  unknownManualNotice:
    "Reconciliation is manual against the provider log. There is no send or resend from this screen.",
  emptyUnknownTitle: "No unknown results",
  emptyUnknownDescription: "Every message has a clear result from the provider.",
  emptyFailedTitle: "No failed messages",
  emptyFailedDescription: "No send failure has been recorded right now.",
  noProviderReply: "No clear reply from the provider.",
  noFailureReason: "No failure reason recorded.",
  reconciliationPill: "Needs reconciliation",
  retryExhaustedPill: "Retries exhausted",

  providerTitle: "Messaging provider",
  configured: "Configured",
  notConfigured: "Not configured",
  credentialSource: "Credential source",
  keyVersion: "Key version",
  keyHidden: "The key itself is not shown on this screen.",
  credentialLoadFailedStrong: "Could not load the credentials. ",
  notConfiguredNotice:
    "The provider credentials are not configured yet, so no messages are sent.",
  credentialsInSettings: "Credentials in settings",
  credentialEnv: "Environment variables",
  credentialDatabase: "Database",
  credentialFile: "Configuration file",
  credentialVault: "Secrets vault",
  credentialNone: "None",

  jobPendingLabel: "Pending processing",
  jobPendingMeaning: "The job has not started yet.",
  jobClaimedLabel: "Processing now",
  jobClaimedMeaning: "A worker has claimed it and it is not finished yet.",
  jobRetryLabel: "Awaiting retry",
  jobRetryMeaning: "The server scheduled another attempt for this job.",
  jobDoneLabel: "Processing finished",
  jobDoneMeaning: "The job completed.",
  jobFailedLabel: "Processing failed",
  jobFailedMeaning: "The job exhausted its attempts.",
  jobCancelledLabel: "Cancelled",
  jobCancelledMeaning: "Cancelled with the campaign.",

  attemptsNone: "no attempts",
  attemptsOne: "1 attempt",
  attemptsTwo: "2 attempts",
  attemptsFew: "{count} attempts",
  attemptsMany: "{count} attempts",
};

export type OperationsCopy = Record<keyof typeof ar, string>;

export function operationsCopy(locale: Locale): OperationsCopy {
  return locale === "en" ? en : ar;
}

export function useOperationsCopy(): OperationsCopy {
  const { locale } = useI18n();
  return operationsCopy(locale);
}
