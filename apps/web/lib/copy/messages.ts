"use client";

import { useI18n, type Locale } from "@/lib/i18n";

/**
 * Message log and message detail copy.
 *
 * `ar` is the source text; `en` is type-checked against its keys so a new
 * string cannot ship in only one language. Status vocabulary lives here too:
 * `message-format.ts` only attaches tones to these labels.
 */
const ar = {
  // List page
  title: "سجل الرسائل",
  subtitle: "بحث وتصفية في الرسائل التي أُنشئت من الحملات المعتمدة.",
  forbiddenTitle: "لا تملك صلاحية عرض سجل الرسائل.",
  forbiddenDescription: "تواصل مع مدير النظام إن كنت تحتاج الوصول إلى سجل الرسائل.",
  backToHome: "العودة إلى الرئيسية",
  total: "الرسائل: {count}",
  newestUpdate: "آخر تحديث في هذه الصفحة {time}",
  sessionExpired: "انتهت الجلسة. سجّل الدخول مرة أخرى.",
  signIn: "تسجيل الدخول",
  loadFailed: "تعذر تحميل الرسائل.",
  retry: "إعادة المحاولة",
  listCaption:
    "سجل الرسائل. الأحدث أولًا، مع الحملة ورقم الهاتف والمبلغ وحالة آخر محاولة.",
  lastPageOnly: "عُرضت الصفحة الأخيرة.",
  processingNotStarted:
    "لم تبدأ معالجة الرسائل بعد. لا شيء أُرسل إلى المزوّد حتى الآن.",
  noMatchesTitle: "لا توجد رسائل مطابقة",
  noMatchesDescription: "جرّب حالة أخرى أو امسح البحث.",
  emptyTitle: "لا توجد رسائل بعد",
  emptyDescription:
    "تُنشأ رسالة واحدة لكل مستلم عند اعتماد الحملة، وتظهر هنا بحالة «بانتظار الإرسال».",
  clearFilters: "مسح عوامل التصفية",
  viewCampaigns: "عرض الحملات",
  itemLabel: "رسالة",

  // History notice
  historyNotice: "عرض فقط — لا يوجد إرسال أو إعادة إرسال يدوي.",

  // Copy feedback
  copyFailed: "تعذر النسخ. حدّد النص وانسخه يدويًا.",

  // Status vocabulary
  statusPendingLabel: "بانتظار الإرسال",
  statusPendingSecond: "لم تُرسل بعد",
  statusPendingFilter: "بانتظار الإرسال",
  statusSubmittingLabel: "قيد الإرسال إلى المزوّد",
  statusSubmittingSecond: "بانتظار رد المزوّد",
  statusSubmittingFilter: "قيد الإرسال",
  statusAcceptedLabel: "قبلها المزوّد",
  statusAcceptedSecond: "لم يصل تأكيد التسليم",
  statusAcceptedFilter: "قبلها المزوّد",
  statusQueuedLabel: "في طابور المزوّد",
  statusQueuedSecond: "لم يصل تأكيد التسليم",
  statusQueuedFilter: "في طابور المزوّد",
  statusDeliveredLabel: "تم التسليم",
  statusDeliveredSecond: "تم التسليم",
  statusDeliveredFilter: "تم التسليم",
  statusFailedLabel: "فشل الإرسال",
  statusFailedSecond: "فشلت المحاولة",
  statusFailedFilter: "فشل الإرسال",
  statusUnknownLabel: "نتيجة غير معروفة",
  statusUnknownSecond: "لا نعرف هل وصلت",
  statusUnknownFilter: "نتيجة غير معروفة",
  statusCancelledLabel: "ملغاة",
  statusCancelledSecond: "أُلغيت قبل المعالجة",
  statusCancelledFilter: "ملغاة",

  // Second lines
  retryAt: "إعادة محاولة {time}",
  deliveredAt: "سُلّمت {time}",
  deliveredNoTime: "تم التسليم",

  // Status explainers (detail page)
  explainerPending: "لم تُرسل إلى المزوّد بعد. تُعالَج الرسائل بالترتيب.",
  explainerSubmitting: "جرت محاولة إرسال ولم يصل ردّها بعد.",
  explainerAccepted:
    "قبول المزوّد ليس تسليمًا. لا يصل تحديث تلقائي لحالة التسليم في هذه المرحلة.",
  explainerQueued: "وضع المزوّد الرسالة في طابوره. هذا لا يعني التسليم.",
  explainerDeliveredAt: "وصل تأكيد تسليم من المزوّد في {time}.",
  explainerDelivered: "وصل تأكيد تسليم من المزوّد.",
  explainerFailedWithSummary:
    "لم يقبل المزوّد الرسالة. {summary} لا تُعاد تلقائيًا.",
  explainerFailed: "لم يقبل المزوّد الرسالة. لا تُعاد تلقائيًا.",
  explainerUnknown:
    "انتهت المحاولة دون رد واضح. قد تكون الرسالة وصلت، لذلك لا تُعاد تلقائيًا.",
  explainerCancelled: "أُلغيت مع إلغاء الحملة. لم تُرسل.",

  // Detail page absence sentences
  absenceFailed:
    "لا يوجد إجراء إعادة إرسال. أصلح سبب الفشل — غالبًا رقم الهاتف أو بيانات المستلم — ثم أنشئ حملة جديدة.",
  absenceUnknown:
    "لم نتأكد من نتيجة آخر محاولة. قد تكون الرسالة وصلت، وإعادة إرسالها قد ترسل نسخة ثانية. لذلك لا تُعاد تلقائيًا ولا يدويًا في هذه المرحلة.",
  absenceAccepted:
    "قبول المزوّد لا يعني التسليم. لا يصل تحديث تلقائي لحالة التسليم في هذه المرحلة.",
  absenceDelivered: "هذه الرسالة مؤكدة التسليم. لا يوجد ما يلزم فعله.",
  absencePending: "لم تُرسل إلى المزوّد بعد. لا يوجد إجراء مطلوب منك.",
  absenceCancelled: "أُلغيت الرسالة مع إلغاء الحملة. لا يمكن إعادتها.",

  // Filter groups
  filterGroupUnfinished: "لم تنتهِ",
  filterGroupFinished: "انتهت",

  // Filter bar
  filterAria: "تصفية الرسائل",
  searchLabel: "ابحث باسم ولي الأمر أو رقم الهاتف",
  clearSearchAria: "مسح البحث",
  campaignField: "الحملة",
  campaignAll: "الحملة: الكل",
  statusField: "الحالة",
  statusAll: "الحالة: الكل",
  filtersPrefix: "تصفية:",
  filterCampaign: "حملة «{name}»",
  filterStatus: "الحالة: {status}",
  filterSearch: "البحث: «{q}»",

  // Table
  recipient: "المستلم",
  campaignColumn: "الحملة",
  phone: "الهاتف",
  amount: "المبلغ",
  statusColumn: "الحالة",
  providerReference: "مرجع المزوّد",
  lastUpdated: "آخر تحديث",
  actions: "الإجراءات",
  campaignPrefix: "الحملة:",
  createdPrefix: "أُنشئت",
  updatedPrefix: "آخر تحديث",
  view: "عرض",
  viewMessage: "عرض الرسالة",
  viewMessageAria: "عرض رسالة {guardian}",
  viewMessageInCampaignAria: "عرض رسالة {guardian} في حملة {campaign}",
  recipientFallback: "مستلم",

  // Detail page
  notFoundTitle: "لم نجد هذه الرسالة",
  notFoundDescription: "قد يكون الرابط قديمًا أو أن الرسالة غير متاحة لحسابك.",
  backToLog: "العودة إلى سجل الرسائل",
  forbiddenMessageTitle: "لا تملك صلاحية عرض هذه الرسالة.",
  forbiddenMessageDescription:
    "تواصل مع مدير النظام إن كنت تحتاج الوصول إلى هذه الرسالة.",
  loadMessageFailed: "تعذر تحميل الرسالة.",
  breadcrumbAria: "مسار التصفح",
  messageDetails: "تفاصيل الرسالة",
  headingTo: "رسالة إلى {name}",

  // Body card
  bodyTitle: "نص الرسالة",
  copyBody: "نسخ النص",
  bodyCopied: "تم نسخ نص الرسالة.",
  noBody: "لا يوجد نص محفوظ لهذه الرسالة.",
  bodyNote: "نسخة مثبّتة وقت الاعتماد. لا تتغيّر إذا عُدّل القالب لاحقًا.",

  // Destination card
  destinationTitle: "الوجهة",
  guardian: "ولي الأمر",
  copyPhoneAria: "نسخ رقم الهاتف",
  phoneCopied: "تم نسخ رقم الهاتف.",
  campaignLabel: "الحملة",
  campaignResults: "نتائج الحملة ↗",
  amountLabel: "المبلغ",
  channelLabel: "القناة",
  unknownChannel: "قناة غير معروفة.",

  // Status card
  statusTitle: "الحالة",
  internalStatus: "الحالة الداخلية",
  submittedAt: "وقت الإرسال إلى المزوّد",
  notSubmittedYet: "لم تُرسل إلى المزوّد بعد.",
  deliveryConfirmation: "تأكيد التسليم",
  noDeliveryConfirmation: "لم يصل تأكيد تسليم.",
  providerStatus: "حالة المزوّد (كما وردت)",
  lastError: "آخر خطأ",
  noRecordedError: "لا يوجد خطأ مسجّل.",

  // Provider references
  providerReferencesTitle: "مراجع المزوّد",
  providerMessageId: "معرّف رسالة المزوّد",
  providerRequestId: "معرّف طلب المزوّد",
  copyProviderMessageIdAria: "نسخ معرّف رسالة المزوّد",
  copyProviderRequestIdAria: "نسخ معرّف طلب المزوّد",
  idCopied: "تم نسخ المعرّف.",
  notRecorded: "لم يُسجَّل.",

  // Attempts
  attemptsTitle: "المحاولات",
  attemptCount: "عدد المحاولات",
  nextAttempt: "المحاولة التالية",
  scheduledFor: "مجدولة في {time}",
  noScheduledAttempt: "لا توجد محاولة مجدولة.",
  retryPolicyNote:
    "تُعاد المحاولة تلقائيًا وفق سياسة المحاولات. لا تحتاج إلى إجراء.",

  // Redacted payload
  payloadTitle: "حمولة استجابة المزوّد (منقّحة)",
  payloadNote:
    "أُزيلت الحقول الحساسة قبل الحفظ. لا تُعرض مفاتيح الوصول ولا نص الطلب الكامل.",
  showPayload: "عرض الحمولة",
  noPayload: "لا توجد حمولة مسجّلة.",

  // Counted noun
  nounZero: "لا رسائل",
  nounOne: "رسالة واحدة",
  nounTwo: "رسالتان",
  nounFew: "رسائل",
  nounMany: "رسالة",

  // Table pager
  pagerShowing: "عرض {from}–{to} من {total}",
  pagerEmpty: "لا توجد {itemLabel}",
  pagerPrevious: "السابق",
  pagerNext: "التالي",
  pagerPreviousAria: "الصفحة السابقة",
  pagerNextAria: "الصفحة التالية",
};

const en: Record<keyof typeof ar, string> = {
  // List page
  title: "Message log",
  subtitle: "Search and filter messages created from approved campaigns.",
  forbiddenTitle: "You do not have permission to view the message log.",
  forbiddenDescription:
    "Contact your administrator if you need access to the message log.",
  backToHome: "Back to the dashboard",
  total: "Messages: {count}",
  newestUpdate: "last updated on this page {time}",
  sessionExpired: "Your session has expired. Sign in again.",
  signIn: "Sign in",
  loadFailed: "Could not load the messages.",
  retry: "Try again",
  listCaption:
    "Message log. Newest first, with the campaign, phone number, amount and latest attempt status.",
  lastPageOnly: "Showing the last page.",
  processingNotStarted:
    "Message processing has not started yet. Nothing has been sent to the provider so far.",
  noMatchesTitle: "No matching messages",
  noMatchesDescription: "Try another status or clear the search.",
  emptyTitle: "No messages yet",
  emptyDescription:
    "One message is created per recipient when a campaign is approved, and appears here as “Pending send”.",
  clearFilters: "Clear filters",
  viewCampaigns: "View campaigns",
  itemLabel: "message",

  historyNotice: "Read-only — there is no manual send or resend.",

  copyFailed: "Could not copy. Select the text and copy it manually.",

  statusPendingLabel: "Pending send",
  statusPendingSecond: "Not sent yet",
  statusPendingFilter: "Pending send",
  statusSubmittingLabel: "Sending to provider",
  statusSubmittingSecond: "Awaiting the provider reply",
  statusSubmittingFilter: "Sending",
  statusAcceptedLabel: "Accepted by provider",
  statusAcceptedSecond: "No delivery confirmation yet",
  statusAcceptedFilter: "Accepted by provider",
  statusQueuedLabel: "In provider queue",
  statusQueuedSecond: "No delivery confirmation yet",
  statusQueuedFilter: "In provider queue",
  statusDeliveredLabel: "Delivered",
  statusDeliveredSecond: "Delivered",
  statusDeliveredFilter: "Delivered",
  statusFailedLabel: "Sending failed",
  statusFailedSecond: "The attempt failed",
  statusFailedFilter: "Sending failed",
  statusUnknownLabel: "Unknown result",
  statusUnknownSecond: "We don’t know whether it arrived",
  statusUnknownFilter: "Unknown result",
  statusCancelledLabel: "Cancelled",
  statusCancelledSecond: "Cancelled before processing",
  statusCancelledFilter: "Cancelled",

  retryAt: "Retry {time}",
  deliveredAt: "Delivered {time}",
  deliveredNoTime: "Delivered",

  explainerPending:
    "Not sent to the provider yet. Messages are processed in order.",
  explainerSubmitting: "A send attempt was made and its reply has not arrived yet.",
  explainerAccepted:
    "Provider acceptance is not delivery. No automatic delivery update arrives at this stage.",
  explainerQueued: "The provider queued the message. This does not mean delivery.",
  explainerDeliveredAt:
    "A delivery confirmation arrived from the provider at {time}.",
  explainerDelivered: "A delivery confirmation arrived from the provider.",
  explainerFailedWithSummary:
    "The provider did not accept the message. {summary} It is not retried automatically.",
  explainerFailed:
    "The provider did not accept the message. It is not retried automatically.",
  explainerUnknown:
    "The attempt ended without a clear reply. The message may have arrived, so it is not retried automatically.",
  explainerCancelled: "Cancelled with the campaign. It was not sent.",

  absenceFailed:
    "There is no resend action. Fix the failure cause — usually the phone number or recipient data — then create a new campaign.",
  absenceUnknown:
    "We could not confirm the result of the last attempt. The message may have arrived, and resending could send a second copy. It is therefore not retried automatically or manually at this stage.",
  absenceAccepted:
    "Provider acceptance does not mean delivery. No automatic delivery update arrives at this stage.",
  absenceDelivered: "This message is confirmed delivered. Nothing needs to be done.",
  absencePending: "Not sent to the provider yet. No action is required from you.",
  absenceCancelled: "The message was cancelled with its campaign. It cannot be restored.",

  filterGroupUnfinished: "Unfinished",
  filterGroupFinished: "Finished",

  filterAria: "Filter messages",
  searchLabel: "Search by guardian name or phone number",
  clearSearchAria: "Clear the search",
  campaignField: "Campaign",
  campaignAll: "Campaign: All",
  statusField: "Status",
  statusAll: "Status: All",
  filtersPrefix: "Filters:",
  filterCampaign: "campaign “{name}”",
  filterStatus: "Status: {status}",
  filterSearch: "Search: “{q}”",

  recipient: "Recipient",
  campaignColumn: "Campaign",
  phone: "Phone",
  amount: "Amount",
  statusColumn: "Status",
  providerReference: "Provider reference",
  lastUpdated: "Last updated",
  actions: "Actions",
  campaignPrefix: "Campaign:",
  createdPrefix: "Created",
  updatedPrefix: "Last updated",
  view: "View",
  viewMessage: "View message",
  viewMessageAria: "View the message to {guardian}",
  viewMessageInCampaignAria: "View the message to {guardian} in campaign {campaign}",
  recipientFallback: "recipient",

  notFoundTitle: "We could not find this message",
  notFoundDescription:
    "The link may be out of date, or the message is not available to your account.",
  backToLog: "Back to the message log",
  forbiddenMessageTitle: "You do not have permission to view this message.",
  forbiddenMessageDescription:
    "Contact your administrator if you need access to this message.",
  loadMessageFailed: "Could not load the message.",
  breadcrumbAria: "Breadcrumb",
  messageDetails: "Message details",
  headingTo: "Message to {name}",

  bodyTitle: "Message text",
  copyBody: "Copy text",
  bodyCopied: "Message text copied.",
  noBody: "No stored text for this message.",
  bodyNote:
    "A copy saved at approval time. It does not change if the template is edited later.",

  destinationTitle: "Destination",
  guardian: "Guardian",
  copyPhoneAria: "Copy phone number",
  phoneCopied: "Phone number copied.",
  campaignLabel: "Campaign",
  campaignResults: "Campaign results ↗",
  amountLabel: "Amount",
  channelLabel: "Channel",
  unknownChannel: "Unknown channel.",

  statusTitle: "Status",
  internalStatus: "Internal status",
  submittedAt: "Time sent to the provider",
  notSubmittedYet: "Not sent to the provider yet.",
  deliveryConfirmation: "Delivery confirmation",
  noDeliveryConfirmation: "No delivery confirmation received.",
  providerStatus: "Provider status (as received)",
  lastError: "Last error",
  noRecordedError: "No recorded error.",

  providerReferencesTitle: "Provider references",
  providerMessageId: "Provider message ID",
  providerRequestId: "Provider request ID",
  copyProviderMessageIdAria: "Copy the provider message ID",
  copyProviderRequestIdAria: "Copy the provider request ID",
  idCopied: "ID copied.",
  notRecorded: "Not recorded.",

  attemptsTitle: "Attempts",
  attemptCount: "Number of attempts",
  nextAttempt: "Next attempt",
  scheduledFor: "Scheduled for {time}",
  noScheduledAttempt: "No scheduled attempt.",
  retryPolicyNote: "Retries are automatic under the retry policy. No action is needed.",

  payloadTitle: "Provider response payload (redacted)",
  payloadNote:
    "Sensitive fields were removed before saving. Access keys and the full request text are never shown.",
  showPayload: "Show payload",
  noPayload: "No stored payload.",

  nounZero: "no messages",
  nounOne: "one message",
  nounTwo: "two messages",
  nounFew: "messages",
  nounMany: "messages",

  pagerShowing: "Showing {from}–{to} of {total}",
  pagerEmpty: "No {itemLabel}s",
  pagerPrevious: "Previous",
  pagerNext: "Next",
  pagerPreviousAria: "Previous page",
  pagerNextAria: "Next page",
};

export type MessagesCopy = Record<keyof typeof ar, string>;

export function messagesCopy(locale: Locale): MessagesCopy {
  return locale === "en" ? en : ar;
}

export function useMessagesCopy(): MessagesCopy {
  const { locale } = useI18n();
  return messagesCopy(locale);
}
