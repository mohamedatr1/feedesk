"use client";

import { useI18n, type Locale } from "@/lib/i18n";

/**
 * Campaign copy. Arabic stays the source of truth; English is a full mirror so
 * an English reader never sees Arabic UI text. Only this module may hold
 * Arabic literals for campaigns.
 */
const ar = {
  // Shared
  backToCampaigns: "العودة إلى الحملات",
  retry: "إعادة المحاولة",
  cancel: "إلغاء",
  save: "حفظ",
  saving: "جارٍ الحفظ…",
  refresh: "تحديث",
  breadcrumbAria: "مسار التصفح",

  // Not found / forbidden
  notFoundTitle: "لم نجد هذه الحملة",
  notFoundDescription: "قد يكون الرابط قديمًا أو أن الحملة غير متاحة لحسابك.",
  forbiddenTitle: "لا تملك صلاحية عرض هذه الحملة.",
  forbiddenDescription: "تواصل مع مدير النظام إن كنت تحتاج الوصول إلى هذه الحملة.",
  loadCampaignError: "تعذر تحميل الحملة",
  loadCampaignErrorDescription: "تعذر تحميل تفاصيل الحملة. أعد المحاولة.",

  // Campaign list
  listTitle: "الحملات",
  listSubtitle: "إعداد حملات التذكير من الكشوف المؤكدة، معاينتها، ثم اعتمادها.",
  listNew: "حملة جديدة",
  listTotal: "الحملات",
  listAwaiting: "بانتظار الاعتماد",
  listLastCampaign: "آخر حملة",
  listLoadError: "تعذر تحميل الحملات.",
  listSessionExpired: "انتهت الجلسة. أعد تسجيل الدخول للمتابعة.",
  listForbidden: "لا تملك صلاحية عرض الحملات.",
  listLoadFailure: "تعذر تحميل الحملات.",
  listHeadingSr: "قائمة الحملات",
  listCaptionSr: "قائمة الحملات. الأحدث أولًا، مع عدد المستلمين والإجماليات لكل عملة.",
  listCampaign: "الحملة",
  listSource: "المصدر",
  listRecipients: "المستلمون",
  listTotals: "الإجماليات",
  listStatus: "الحالة",
  listCreatedBy: "أنشأها",
  listApprovedBy: "اعتمادها",
  listActionsSr: "الإجراءات",
  listTemplate: "القالب:",
  listVersion: "إ{version}",
  listCreatedOn: "أُنشئت {date}",
  listExcludedShort: "مستثنى {count}",
  actionContinue: "متابعة الإعداد",
  actionReview: "مراجعة واعتماد",
  actionResults: "النتائج",
  actionView: "عرض",
  listActionAria: "{label} حملة {name}",
  listEmptyStatusTitle: "لا توجد حملات بهذه الحالة",
  listEmptyStatusDescription: "جرّب حالة أخرى.",
  listEmptyTitle: "لا توجد حملات بعد",
  listEmptyDescription:
    "أنشئ حملة من كشف أقساط مؤكد لمعاينة المستلمين والمبالغ قبل الاعتماد.",
  listViewAll: "عرض كل الحملات",
  listNeedStatement: "تحتاج كشفًا مؤكدًا أولًا.",
  listViewStatements: "عرض الكشوف",
  listPager: "حملة",
  listFilterAria: "تصفية الحملات حسب الحالة",
  listFilterAll: "الكل",
  listLastPreview: "آخر معاينة {date}",
  listNotReviewed: "لم تُراجع بعد",
  listSubmittedAt: "أُرسلت للاعتماد {date}",
  listApprovedAt: "اعتُمدت {date}",
  listCancelledAt: "أُلغيت {date}",

  // Detail
  detailTemplate: "القالب:",
  detailVersion: "الإصدار {version}",
  detailSource: "المصدر:",
  detailCreatedOn: "أُنشئت {date}",
  detailBy: "بواسطة",
  detailResults: "نتائج الرسائل",
  noticeDraftCreated: "أُنشئت المسودة. راجع المستلمين والمبالغ قبل الإرسال للاعتماد.",
  actionForbidden: "لا تملك صلاحية تنفيذ هذا الإجراء على هذه الحملة.",
  submitSuccess: "أُرسلت الحملة للاعتماد.",
  submitFailure: "تعذر الإرسال للاعتماد. أعد المحاولة.",
  approveSuccess: "تم اعتماد الحملة وتثبيت نسختها.",
  approveAlready: "الحملة معتمدة مسبقًا.",
  approveFailure: "تعذر اعتماد الحملة. أعد المحاولة.",
  cancelSuccess: "أُلغيت الحملة.",
  cancelFailure: "تعذر إلغاء الحملة. أعد المحاولة.",
  previewSetupError: "تعذر تجهيز معاينة الرسالة لهذا المستلم.",
  previewForbidden: "لا تملك صلاحية معاينة رسائل الحملة.",
  previewNotFound: "لم نعد نجد هذه الحملة أو معاينتها.",
  previewLoadError: "تعذر تحميل معاينة الرسالة. أعد المحاولة.",
  nameRequired: "أدخل اسمًا للحملة.",
  draftUpdated: "حُدِّثت المسودة وأُعيد حساب المعاينة.",
  saveFailure: "تعذر حفظ التعديلات. أعد المحاولة.",
  editTitle: "تعديل المسودة",
  editName: "اسم الحملة",
  editTemplate: "قالب الرسالة",
  editSourceNote: "لا يمكن تغيير الكشف بعد إنشاء الحملة. أنشئ حملة جديدة.",
  currentTemplate: "القالب الحالي",
  totalsTitle: "الإجماليات المستحقة",
  totalsNote: "لا تُجمع العملات معًا.",
  cancelledTitle: "أُلغيت هذه الحملة",
  cancelledAt: "أُلغيت في {date}",
  cancelReason: "السبب: «{reason}»",
  cancelledReadOnly: "النسخة المحفوظة للعرض فقط. لا يوجد إجراء إرسال أو إعادة إرسال.",
  cancelledPending: "أُلغيت الرسائل المعلّقة. بقيت نسخة المستلمين محفوظة.",

  // Facts
  factsTitle: "بيانات الحملة",
  factsSource: "المصدر",
  factsStatement: "الكشف",
  factsSourceNote: "تعديلات الكشف بعد الاعتماد لا تغيّر هذه النسخة.",
  factsTemplate: "القالب",
  factsCreated: "أُنشئت",
  factsSubmitted: "أُرسلت للاعتماد",
  factsLastPreview: "آخر معاينة",
  factsApproved: "اعتُمدت",

  // Counts
  countsRecipients: "المستلمون",
  countsExcluded: "مستثناة",
  countsWarnings: "التحذيرات",
  countsMessages: "الرسائل المُنشأة",

  // Action bar
  barRecipients: "المستلمون:",
  barExcluded: "مستثناة:",
  barWarnings: "التحذيرات:",
  barAwaitingSince: "بانتظار الاعتماد منذ {date}",
  barApprovedLocked: "معتمدة · نسخة مقفلة",
  barMessagesPending: "الرسائل: بانتظار الإرسال ({count})",
  barCancelled: "أُلغيت {date}",
  barApproveRestricted:
    "الاعتماد متاح لمدير النظام أو لموظف لديه صلاحية اعتماد الحملات.",
  barCancel: "إلغاء الحملة",
  barApprove: "اعتماد الحملة",
  barEdit: "تعديل",
  barSubmit: "إرسال للاعتماد",

  // Builder
  builderTitle: "حملة جديدة",
  builderSubtitle: "اختر كشفًا مؤكدًا وقالبًا، ثم أنشئ المسودة لمعاينة المستلمين.",
  builderForbiddenTitle: "لا تملك صلاحية إنشاء حملة",
  builderForbiddenDescription:
    "إنشاء الحملات متاح لحسابات الموظفين الإداريين. تواصل مع مدير النظام.",
  builderStepImport: "الكشف المؤكد",
  builderStepName: "اسم الحملة",
  builderStepTemplate: "قالب الرسالة",
  builderNameLabel: "اسم الحملة",
  builderNamePlaceholder: "مثال: تذكير رسوم الفصل الأول",
  builderNameHint: "يظهر في القائمة وفي سجل العمليات.",
  builderNoTemplateTitle: "لا يوجد قالب رسائل نشط",
  builderNoTemplateDescription:
    "تحتاج الحملة إلى قالب نشط. اطلب من مدير النظام تفعيل قالب.",
  builderOpenTemplates: "فتح القوالب",
  builderTemplateLabel: "قالب الرسالة",
  builderUnknownVariables:
    "متغيرات غير معروفة في هذا القالب: {variables}. يمكن إنشاء المسودة، لكن لا يمكن اعتمادها قبل تصحيح القالب.",
  builderOpenTemplate: "فتح القالب",
  builderTemplateBodyNote: "نص القالب كما هو. تُستبدل المتغيرات عند إنشاء المسودة.",
  builderTemplateBodyError: "تعذر تحميل نص القالب. يمكنك المتابعة بالقالب المحدد.",
  builderChecksTitle: "قبل الإنشاء",
  builderCheckImportOk: "تم اختيار كشف مؤكد",
  builderCheckImportMissing: "لم يُختر كشف مؤكد",
  builderCheckNameOk: "الاسم جاهز",
  builderCheckNameMissing: "أدخل اسمًا للحملة",
  builderCheckTemplateMissing: "لا يوجد قالب نشط",
  builderNoSend: "لن تُرسل أي رسالة.",
  builderAfterCreate: "بعد الإنشاء تُحسب الاستحقاقات وتظهر المعاينة الكاملة.",
  builderCreating: "جارٍ إنشاء المسودة…",
  builderCreate: "إنشاء المسودة",
  builderLoadingImports: "جارٍ تحميل الكشوف المؤكدة…",
  builderLoadingTemplates: "جارٍ تحميل القوالب…",
  builderChooseImport: "اختر كشفًا مؤكدًا للبدء.",
  builderEnterName: "أدخل اسمًا للحملة.",
  builderNoTemplate: "لا يوجد قالب رسائل نشط.",
  builderErrNetwork: "تعذر الاتصال بالخادم. تحقق من الشبكة وأعد المحاولة.",
  builderErrImportNotConfirmed:
    "هذا الكشف غير مؤكد. لا يمكن بناء حملة من كشف غير مؤكد.",
  builderErrNoActiveTemplate:
    "لا يوجد قالب رسائل نشط. اطلب من مدير النظام تفعيل قالب ثم أعد المحاولة.",
  builderErrTemplateNotFound: "القالب المحدد غير موجود. اختر قالبًا آخر.",
  builderErrForbidden: "لا تملك صلاحية إنشاء حملة.",
  builderErrCreate: "تعذر إنشاء المسودة. أعد المحاولة.",
  builderErrComplete: "أكمل اختيار الكشف المؤكد وقالب الرسالة.",
  builderErrImportsLoad: "تعذر تحميل الكشوف المؤكدة.",
  builderErrTemplatesLoad: "تعذر تحميل القوالب النشطة.",

  // Confirmed import picker
  pickerLoadError: "تعذر تحميل الكشوف المؤكدة.",
  pickerEmptyTitle: "لا يوجد كشف مؤكد",
  pickerEmptyDescription: "تُبنى الحملات من كشوف مؤكدة فقط. أكّد كشفًا أولًا.",
  pickerViewStatements: "عرض الكشوف",
  pickerLegend: "الكشف المؤكد",
  pickerConfirmed: "مؤكد",
  pickerRows: "{count} أسطر",
  pickerRowsOne: "{count} سطر",
  pickerViewAll: "عرض كل الكشوف المؤكدة",
  pickerShowing: "تُعرض أحدث {shown} من {total} كشفًا مؤكدًا.",

  // Snapshot
  snapshotTitle: "نسخة معتمدة ومقفلة",
  snapshotApprovedAt: "اعتُمدت في {date}",
  snapshotApprovedBy: "اعتُمدت في {date} بواسطة {name}.",
  snapshotRecipients: "المستلمون المثبّتون:",
  snapshotTotals: "الإجماليات:",
  snapshotLocked: "لا يمكن تعديل هذه الحملة أو مستلميها.",

  // Snapshot hash
  hashLabel: "بصمة النسخة",
  hashDescription:
    "تثبت أن هذه النسخة لم تتغيّر. تُحسب من بيانات الحملة والمستلمين عند الاعتماد.",
  hashCopyAria: "نسخ بصمة النسخة",
  hashCopy: "نسخ",
  hashCopied: "تم نسخ البصمة.",
  hashCopyFailed: "تعذر النسخ. حدّد النص وانسخه يدويًا.",

  // Processing notice
  processingAria: "حالة معالجة الرسائل",
  processingText: "بدأت معالجة الرسائل. راجع نتائج الرسائل لمعرفة الحالات المؤكدة.",

  // No-send notice
  noSendAria: "حالة الإرسال",
  noSendFullTitle: "لم تُرسل أي رسالة من هذه الحملة بعد",
  noSendFullBody:
    "اعتماد الحملة يثبّت نسختها فقط. لم تبدأ معالجة رسائلها، ولا يوجد إجراء إرسال أو إعادة إرسال يدوي.",
  noSendStrip: "عرض فقط — لا يوجد إرسال أو إعادة إرسال يدوي.",

  // Submit dialog
  submitTitle: "إرسال الحملة للاعتماد",
  submitDescription: "سيتم إعادة حساب المستلمين من الكشف المؤكد قبل الإرسال للاعتماد.",
  submitWarningCount: " — العدد: {count}",
  submitNoSend: "لن تُرسل أي رسالة. ستصبح الحملة بانتظار الاعتماد.",
  submitBlockedTitle: "تعذر الإرسال للاعتماد.",
  submitConfirm: "إرسال للاعتماد",
  submitBusy: "جارٍ الإرسال للاعتماد…",

  // Approve dialog
  approveTitle: "اعتماد الحملة",
  approveDescription:
    "سيتم تثبيت نسخة غير قابلة للتعديل من هذه الحملة. لا يمكن تعديل المستلمين أو المبالغ بعد الاعتماد.",
  approveWarnings: "التحذيرات ({count})",
  approveInfo:
    "لن تُرسل أي رسالة. سيُنشأ لكل مستلم سجل رسالة بانتظار الإرسال، ولا يوجد إرسال إلى المزوّد في هذه المرحلة.",
  approveCheckbox: "راجعت التحذيرات وأفهم أن الاعتماد نهائي ولا يمكن تعديل الحملة بعده.",
  approveGate: "أكّد أنك راجعت التحذيرات للاعتماد.",
  approveBlockedTitle: "تعذر الاعتماد: الحملة غير جاهزة للاعتماد.",
  approveConfirm: "اعتماد وتثبيت الحملة",
  approveBusy: "جارٍ الاعتماد…",

  // Cancel dialog
  cancelDialogTitle: "إلغاء الحملة",
  cancelDialogDescription:
    "سيتوقف العمل على هذه الحملة نهائيًا وتبقى في السجل بحالة «ملغاة». لم تُرسل أي رسالة.",
  cancelDialogApprovedExtra:
    "ستُلغى الرسائل المعلّقة المرتبطة بالحملة. ستبقى نسخة المستلمين محفوظة.",
  cancelDialogReason: "سبب الإلغاء",
  cancelDialogReasonRequired: "اذكر سبب إلغاء حملة معتمدة.",
  cancelDialogHintRequired: "يُسجَّل في سجل العمليات، وهو مطلوب لحملة معتمدة.",
  cancelDialogHintOptional: "اختياري، لكنه يساعد في سجل العمليات.",
  cancelDialogConfirm: "إلغاء الحملة",
  cancelDialogBusy: "جارٍ الإلغاء…",

  // Dialog summary
  summaryRecipients: "المستلمون",
  summaryExcluded: "مستثناة",
  summaryWarnings: "التحذيرات",

  // Recipient table
  recipientsTitle: "المستلمون ({count})",
  recipientsFrozenNote:
    "بيانات مثبّتة وقت الاعتماد. لا تتغير بتغيّر الكشف أو أولياء الأمور.",
  recipientsSearchAria: "ابحث باسم ولي الأمر أو رقم الهاتف",
  recipientsSearchPlaceholder: "ابحث باسم ولي الأمر أو رقم الهاتف",
  recipientsEmptyTitle: "لا يوجد مستلم مؤهل",
  recipientsEmptyDescription: "كل السجلات في هذا الكشف استُثنيت. راجع أسباب الاستثناء أدناه.",
  recipientsShowExcluded: "عرض المستثناة",
  recipientsCaption: "مستلمو حملة {name}، مع المبلغ والعملة وحالة التحقق.",
  recipientsGuardian: "ولي الأمر",
  recipientsPhone: "الهاتف",
  recipientsStudents: "الطلاب",
  recipientsPeriods: "الفصول",
  recipientsAmount: "المبلغ",
  recipientsCurrency: "العملة",
  recipientsStatus: "الحالة",
  recipientsActionsSr: "الإجراءات",
  recipientsBalances: "{count} أرصدة",
  recipientsBalanceOne: "{count} رصيد",
  recipientsWarning: "تحذير",
  recipientsValid: "صالح",
  recipientsPreviewAria: "معاينة رسالة {name}",
  recipientsPreview: "معاينة الرسالة",
  recipientsLoading: "جارٍ التحميل…",
  recipientsNoMatch: "لا يوجد مستلم يطابق البحث.",
  recipientsPager: "مستلم",

  // Excluded table
  excludedTitle: "المستثناة ({count})",
  excludedFrozen: "كما كانت وقت الاعتماد.",
  excludedDescription: "هذه السجلات لم تدخل الحملة. الأسباب من بيانات الكشف المؤكد.",
  excludedCaption: "السجلات المستثناة من حملة {name} مع سبب الاستثناء.",
  excludedGuardian: "ولي الأمر",
  excludedPhone: "الهاتف",
  excludedAmount: "المبلغ",
  excludedCurrency: "العملة",
  excludedReason: "سبب الاستثناء",
  excludedNoPhone: "لا يوجد رقم هاتف",

  // Campaign warnings
  warningsTitle: "التحذيرات ({count})",
  warningsAcknowledgedTitle: "التحذيرات التي تم تأكيدها ({count})",
  warningsCount: "العدد: {count}",
  warningsAckNote: "تم تأكيد هذه التحذيرات عند الاعتماد.",
  warningsCanApproveNote: "التحذيرات لا تمنع الاعتماد، لكن يجب تأكيدها عند الاعتماد.",
  warningsOtherNote: "سيطّلع المسؤول عن الاعتماد على هذه التحذيرات قبل الاعتماد.",

  // Blocking reasons
  blockingTitle: "ما يمنع الاعتماد ({count})",
  blockingVariables: "المتغيرات: {variables}",
  blockingShowExcluded: "عرض المستثناة",
  blockingActivateVersion: "تفعيل إصدار",
  blockingOpenTemplate: "فتح القالب",
  blockingContactActivate: "تواصل مع مدير النظام لتفعيل القالب.",
  blockingContactFix: "تواصل مع مدير النظام لتصحيح القالب.",
  blockingChooseTemplate: "اختيار قالب آخر",
  blockingCannotEdit: "لا يمكن تعديل هذه الحملة في حالتها الحالية.",

  // Results
  resultsTitle: "نتائج الرسائل",
  resultsCampaign: "الحملة:",
  resultsLastActivity: "آخر نشاط {date}",
  resultsNoActivity: "لا يوجد نشاط بعد.",
  resultsNoActivityDash: "آخر نشاط —",
  resultsRefreshed: "حُدِّثت البيانات {date}.",
  resultsCountsError: "تعذر تحميل أعداد الرسائل.",
  resultsMessagesError: "تعذر تحميل رسائل الحملة.",
  resultsNotStartedTitle: "لم تُنشأ رسائل هذه الحملة بعد",
  resultsNotStartedDescription: "تُنشأ الرسائل عند اعتماد الحملة.",
  resultsNoMessagesTitle: "لا توجد رسائل لهذه الحملة",
  resultsNoMessagesDescription: "لم تُنشأ سجلات رسائل عند الاعتماد.",
  resultsViewCampaign: "عرض الحملة",
  resultsCountsSr: "أعداد رسائل الحملة",
  resultsDeliveryNote: "قبول المزوّد لا يعني التسليم. تظهر الحالات المؤكدة فقط.",
  resultsApprovedNotStarted:
    "لم تبدأ معالجة الرسائل بعد. لا شيء أُرسل إلى المزوّد حتى الآن.",
  resultsCancelled:
    "أُلغيت الحملة في {date}. الرسائل التي لم تُعالَج أُلغيت.",
  resultsMessagesHeading: "الرسائل ({count})",
  resultsOpenMessages: "عرض في سجل الرسائل ↗",
  resultsOpenMessagesPlain: "عرض في سجل الرسائل",
  resultsClamped: "عُرضت الصفحة الأخيرة.",
  resultsMessagesForbiddenTitle: "لا تملك صلاحية عرض تفاصيل الرسائل.",
  resultsMessagesForbiddenDescription: "تظهر الأعداد فقط.",
  resultsLoadingCaption: "رسائل الحملة قيد التحميل.",
  resultsCaption: "رسائل حملة {name}، مع الحالة ووقت آخر تحديث.",
  resultsCampaignFallback: "الحملة",
  resultsPageOf: "هذه الصفحة تعرض {shown} من {total}. الأعداد أعلاه لكل رسائل الحملة.",
  resultsPager: "رسالة",

  // Results counts
  resultsCountsTotal: "الإجمالي",
  resultsCountsPending: "لم تبدأ",
  resultsCountsUnconfirmed: "لم يصل تأكيد التسليم",
  resultsCountsDelivered: "تم التسليم",
  resultsCountsReview: "تحتاج مراجعة",
  resultsCountsCancelled: "ملغاة",
  resultsCountsSubmitting: "قيد الإرسال {count}",
  resultsCountsAccepted: "قبلها المزوّد {count}",
  resultsCountsQueued: "في الطابور {count}",
  resultsCountsFailed: "فشل الإرسال {count}",
  resultsCountsUnknown: "نتيجة غير معروفة {count}",

  // Results review panel
  reviewTitle: "تحتاج مراجعة ({count})",
  reviewFailedTitle: "فشل الإرسال ({count})",
  reviewFailedBody:
    "لم يقبل المزوّد هذه الرسائل. راجع سبب الفشل في كل رسالة، ثم أنشئ حملة جديدة بعد تصحيح البيانات.",
  reviewFailedLink: "عرض رسائل فشل الإرسال",
  reviewUnknownTitle: "نتيجة غير معروفة ({count})",
  reviewUnknownBody: "لم نتأكد من وصول هذه الرسائل. قد تكون وصلت، ولا تُعاد تلقائيًا.",
  reviewUnknownLink: "عرض الرسائل غير المعروفة",

  // Message preview
  previewTitle: "معاينة الرسالة",
  previewCopyPhone: "نسخ رقم الهاتف",
  previewBodyAria: "نص الرسالة",
  previewAmount: "المبلغ",
  previewPeriods: "الفصول",
  previewStudents: "الطلاب",
  previewBalances: "الأرصدة",
  previewChars: "عدد الأحرف",
  previewWarnings: "تحذيرات على هذا المستلم",
  previewPosition: "المستلم {index} من {total}",
  previewClose: "إغلاق",
  previewPrev: "السابق",
  previewNext: "التالي",
  previewPrevAria: "المستلم السابق: {name}",
  previewNextAria: "المستلم التالي: {name}",
};

const en: Record<keyof typeof ar, string> = {
  // Shared
  backToCampaigns: "Back to campaigns",
  retry: "Try again",
  cancel: "Cancel",
  save: "Save",
  saving: "Saving…",
  refresh: "Refresh",
  breadcrumbAria: "Breadcrumb",

  // Not found / forbidden
  notFoundTitle: "Campaign not found",
  notFoundDescription: "The link may be outdated, or this campaign is not available to your account.",
  forbiddenTitle: "You do not have permission to view this campaign.",
  forbiddenDescription: "Contact your administrator if you need access to this campaign.",
  loadCampaignError: "Could not load the campaign",
  loadCampaignErrorDescription: "Could not load the campaign details. Try again.",

  // Campaign list
  listTitle: "Campaigns",
  listSubtitle: "Prepare reminder campaigns from confirmed statements, preview them, then approve them.",
  listNew: "New campaign",
  listTotal: "Campaigns",
  listAwaiting: "Awaiting approval",
  listLastCampaign: "Last campaign",
  listLoadError: "Could not load campaigns.",
  listSessionExpired: "Your session has expired. Sign in again to continue.",
  listForbidden: "You do not have permission to view campaigns.",
  listLoadFailure: "Could not load campaigns.",
  listHeadingSr: "Campaign list",
  listCaptionSr: "Campaign list, newest first, with recipient counts and totals per currency.",
  listCampaign: "Campaign",
  listSource: "Source",
  listRecipients: "Recipients",
  listTotals: "Totals",
  listStatus: "Status",
  listCreatedBy: "Created by",
  listApprovedBy: "Approved by",
  listActionsSr: "Actions",
  listTemplate: "Template:",
  listVersion: "v{version}",
  listCreatedOn: "Created {date}",
  listExcludedShort: "{count} excluded",
  actionContinue: "Continue setup",
  actionReview: "Review and approve",
  actionResults: "Results",
  actionView: "View",
  listActionAria: "{label} campaign {name}",
  listEmptyStatusTitle: "No campaigns with this status",
  listEmptyStatusDescription: "Try another status.",
  listEmptyTitle: "No campaigns yet",
  listEmptyDescription:
    "Create a campaign from a confirmed fee statement to preview recipients and amounts before approval.",
  listViewAll: "View all campaigns",
  listNeedStatement: "You need a confirmed statement first.",
  listViewStatements: "View statements",
  listPager: "campaign",
  listFilterAria: "Filter campaigns by status",
  listFilterAll: "All",
  listLastPreview: "Last preview {date}",
  listNotReviewed: "Not reviewed yet",
  listSubmittedAt: "Submitted for approval {date}",
  listApprovedAt: "Approved {date}",
  listCancelledAt: "Cancelled {date}",

  // Detail
  detailTemplate: "Template:",
  detailVersion: "Version {version}",
  detailSource: "Source:",
  detailCreatedOn: "Created {date}",
  detailBy: "by",
  detailResults: "Message results",
  noticeDraftCreated: "The draft was created. Review recipients and amounts before submitting for approval.",
  actionForbidden: "You do not have permission to perform this action on this campaign.",
  submitSuccess: "The campaign was submitted for approval.",
  submitFailure: "Could not submit for approval. Try again.",
  approveSuccess: "The campaign was approved and its snapshot locked.",
  approveAlready: "The campaign was already approved.",
  approveFailure: "Could not approve the campaign. Try again.",
  cancelSuccess: "The campaign was cancelled.",
  cancelFailure: "Could not cancel the campaign. Try again.",
  previewSetupError: "Could not prepare the message preview for this recipient.",
  previewForbidden: "You do not have permission to preview campaign messages.",
  previewNotFound: "This campaign or its preview is no longer available.",
  previewLoadError: "Could not load the message preview. Try again.",
  nameRequired: "Enter a campaign name.",
  draftUpdated: "The draft was updated and the preview recalculated.",
  saveFailure: "Could not save the changes. Try again.",
  editTitle: "Edit draft",
  editName: "Campaign name",
  editTemplate: "Message template",
  editSourceNote: "The source statement cannot change after a campaign is created. Create a new campaign.",
  currentTemplate: "Current template",
  totalsTitle: "Outstanding totals",
  totalsNote: "Currencies are never combined.",
  cancelledTitle: "This campaign was cancelled",
  cancelledAt: "Cancelled on {date}",
  cancelReason: "Reason: “{reason}”",
  cancelledReadOnly: "The saved snapshot is read-only. There is no send or resend action.",
  cancelledPending: "Pending messages were cancelled. The recipient snapshot was kept.",

  // Facts
  factsTitle: "Campaign details",
  factsSource: "Source",
  factsStatement: "Statement",
  factsSourceNote: "Statement changes after approval do not alter this snapshot.",
  factsTemplate: "Template",
  factsCreated: "Created",
  factsSubmitted: "Submitted for approval",
  factsLastPreview: "Last preview",
  factsApproved: "Approved",

  // Counts
  countsRecipients: "Recipients",
  countsExcluded: "Excluded",
  countsWarnings: "Warnings",
  countsMessages: "Created messages",

  // Action bar
  barRecipients: "Recipients:",
  barExcluded: "Excluded:",
  barWarnings: "Warnings:",
  barAwaitingSince: "Awaiting approval since {date}",
  barApprovedLocked: "Approved · snapshot locked",
  barMessagesPending: "Messages: pending send ({count})",
  barCancelled: "Cancelled {date}",
  barApproveRestricted:
    "Approval is available to the system administrator or a staff member with the campaign approval permission.",
  barCancel: "Cancel campaign",
  barApprove: "Approve campaign",
  barEdit: "Edit",
  barSubmit: "Submit for approval",

  // Builder
  builderTitle: "New campaign",
  builderSubtitle: "Choose a confirmed statement and a template, then create the draft to preview recipients.",
  builderForbiddenTitle: "You do not have permission to create a campaign",
  builderForbiddenDescription:
    "Campaign creation is available to administrative staff accounts. Contact your administrator.",
  builderStepImport: "Confirmed statement",
  builderStepName: "Campaign name",
  builderStepTemplate: "Message template",
  builderNameLabel: "Campaign name",
  builderNamePlaceholder: "Example: First-term fee reminder",
  builderNameHint: "Shown in the list and in the audit log.",
  builderNoTemplateTitle: "No active message template",
  builderNoTemplateDescription:
    "A campaign needs an active template. Ask your administrator to activate one.",
  builderOpenTemplates: "Open templates",
  builderTemplateLabel: "Message template",
  builderUnknownVariables:
    "Unknown variables in this template: {variables}. The draft can be created, but it cannot be approved until the template is fixed.",
  builderOpenTemplate: "Open template",
  builderTemplateBodyNote: "The template body as written. Variables are replaced when the draft is created.",
  builderTemplateBodyError: "Could not load the template body. You can continue with the selected template.",
  builderChecksTitle: "Before creating",
  builderCheckImportOk: "A confirmed statement is selected",
  builderCheckImportMissing: "No confirmed statement selected",
  builderCheckNameOk: "Name is ready",
  builderCheckNameMissing: "Enter a campaign name",
  builderCheckTemplateMissing: "No active template",
  builderNoSend: "No message will be sent.",
  builderAfterCreate: "After creation, entitlements are calculated and the full preview appears.",
  builderCreating: "Creating draft…",
  builderCreate: "Create draft",
  builderLoadingImports: "Loading confirmed statements…",
  builderLoadingTemplates: "Loading templates…",
  builderChooseImport: "Choose a confirmed statement to start.",
  builderEnterName: "Enter a campaign name.",
  builderNoTemplate: "No active message template.",
  builderErrNetwork: "Could not reach the server. Check your network and try again.",
  builderErrImportNotConfirmed:
    "This statement is not confirmed. A campaign cannot be built from an unconfirmed statement.",
  builderErrNoActiveTemplate:
    "No active message template. Ask your administrator to activate one, then try again.",
  builderErrTemplateNotFound: "The selected template was not found. Choose another template.",
  builderErrForbidden: "You do not have permission to create a campaign.",
  builderErrCreate: "Could not create the draft. Try again.",
  builderErrComplete: "Complete the confirmed statement and message template selections.",
  builderErrImportsLoad: "Could not load confirmed statements.",
  builderErrTemplatesLoad: "Could not load active templates.",

  // Confirmed import picker
  pickerLoadError: "Could not load confirmed statements.",
  pickerEmptyTitle: "No confirmed statement",
  pickerEmptyDescription: "Campaigns are built from confirmed statements only. Confirm a statement first.",
  pickerViewStatements: "View statements",
  pickerLegend: "Confirmed statement",
  pickerConfirmed: "Confirmed",
  pickerRows: "{count} rows",
  pickerRowsOne: "{count} row",
  pickerViewAll: "View all confirmed statements",
  pickerShowing: "Showing the newest {shown} of {total} confirmed statements.",

  // Snapshot
  snapshotTitle: "Approved and locked snapshot",
  snapshotApprovedAt: "Approved on {date}",
  snapshotApprovedBy: "Approved on {date} by {name}.",
  snapshotRecipients: "Locked recipients:",
  snapshotTotals: "Totals:",
  snapshotLocked: "This campaign and its recipients cannot be edited.",

  // Snapshot hash
  hashLabel: "Snapshot fingerprint",
  hashDescription:
    "Proves this snapshot has not changed. It is computed from the campaign and recipient data at approval.",
  hashCopyAria: "Copy snapshot fingerprint",
  hashCopy: "Copy",
  hashCopied: "Fingerprint copied.",
  hashCopyFailed: "Could not copy. Select the text and copy it manually.",

  // Processing notice
  processingAria: "Message processing status",
  processingText: "Message processing has started. Check message results for confirmed statuses.",

  // No-send notice
  noSendAria: "Sending status",
  noSendFullTitle: "No message has been sent from this campaign yet",
  noSendFullBody:
    "Approving a campaign only locks its snapshot. Message processing has not started, and there is no manual send or resend action.",
  noSendStrip: "Read-only — there is no manual send or resend.",

  // Submit dialog
  submitTitle: "Submit campaign for approval",
  submitDescription: "Recipients will be recalculated from the confirmed statement before submitting for approval.",
  submitWarningCount: " — Count: {count}",
  submitNoSend: "No message will be sent. The campaign will be awaiting approval.",
  submitBlockedTitle: "Could not submit for approval.",
  submitConfirm: "Submit for approval",
  submitBusy: "Submitting for approval…",

  // Approve dialog
  approveTitle: "Approve campaign",
  approveDescription:
    "An immutable snapshot of this campaign will be locked. Recipients and amounts cannot be edited after approval.",
  approveWarnings: "Warnings ({count})",
  approveInfo:
    "No message will be sent. A pending message record is created for each recipient, and nothing is sent to the provider at this stage.",
  approveCheckbox:
    "I reviewed the warnings and understand that approval is final and the campaign cannot be edited afterwards.",
  approveGate: "Confirm that you reviewed the warnings to approve.",
  approveBlockedTitle: "Could not approve: the campaign is not ready for approval.",
  approveConfirm: "Approve and lock campaign",
  approveBusy: "Approving…",

  // Cancel dialog
  cancelDialogTitle: "Cancel campaign",
  cancelDialogDescription:
    "Work on this campaign will stop permanently and it stays in the record as “cancelled”. No message was sent.",
  cancelDialogApprovedExtra:
    "Pending messages linked to the campaign will be cancelled. The recipient snapshot will be kept.",
  cancelDialogReason: "Cancellation reason",
  cancelDialogReasonRequired: "State a reason for cancelling an approved campaign.",
  cancelDialogHintRequired: "Recorded in the audit log; required for an approved campaign.",
  cancelDialogHintOptional: "Optional, but it helps the audit log.",
  cancelDialogConfirm: "Cancel campaign",
  cancelDialogBusy: "Cancelling…",

  // Dialog summary
  summaryRecipients: "Recipients",
  summaryExcluded: "Excluded",
  summaryWarnings: "Warnings",

  // Recipient table
  recipientsTitle: "Recipients ({count})",
  recipientsFrozenNote: "Data locked at approval. It does not change with the statement or guardians.",
  recipientsSearchAria: "Search by guardian name or phone number",
  recipientsSearchPlaceholder: "Search by guardian name or phone number",
  recipientsEmptyTitle: "No eligible recipients",
  recipientsEmptyDescription: "Every record in this statement was excluded. Review the exclusion reasons below.",
  recipientsShowExcluded: "Show excluded",
  recipientsCaption: "Recipients of campaign {name}, with amount, currency, and validation status.",
  recipientsGuardian: "Guardian",
  recipientsPhone: "Phone",
  recipientsStudents: "Students",
  recipientsPeriods: "Periods",
  recipientsAmount: "Amount",
  recipientsCurrency: "Currency",
  recipientsStatus: "Status",
  recipientsActionsSr: "Actions",
  recipientsBalances: "{count} balances",
  recipientsBalanceOne: "{count} balance",
  recipientsWarning: "Warning",
  recipientsValid: "Valid",
  recipientsPreviewAria: "Preview message for {name}",
  recipientsPreview: "Preview message",
  recipientsLoading: "Loading…",
  recipientsNoMatch: "No recipient matches the search.",
  recipientsPager: "recipient",

  // Excluded table
  excludedTitle: "Excluded ({count})",
  excludedFrozen: "As recorded at approval.",
  excludedDescription: "These records were not included in the campaign. Reasons come from confirmed statement data.",
  excludedCaption: "Records excluded from campaign {name} with the exclusion reason.",
  excludedGuardian: "Guardian",
  excludedPhone: "Phone",
  excludedAmount: "Amount",
  excludedCurrency: "Currency",
  excludedReason: "Exclusion reason",
  excludedNoPhone: "No phone number",

  // Campaign warnings
  warningsTitle: "Warnings ({count})",
  warningsAcknowledgedTitle: "Acknowledged warnings ({count})",
  warningsCount: "Count: {count}",
  warningsAckNote: "These warnings were acknowledged at approval.",
  warningsCanApproveNote: "Warnings do not block approval, but they must be acknowledged when approving.",
  warningsOtherNote: "The approver will see these warnings before approval.",

  // Blocking reasons
  blockingTitle: "What blocks approval ({count})",
  blockingVariables: "Variables: {variables}",
  blockingShowExcluded: "Show excluded",
  blockingActivateVersion: "Activate a version",
  blockingOpenTemplate: "Open template",
  blockingContactActivate: "Contact your administrator to activate the template.",
  blockingContactFix: "Contact your administrator to fix the template.",
  blockingChooseTemplate: "Choose another template",
  blockingCannotEdit: "This campaign cannot be edited in its current state.",

  // Results
  resultsTitle: "Message results",
  resultsCampaign: "Campaign:",
  resultsLastActivity: "Last activity {date}",
  resultsNoActivity: "No activity yet.",
  resultsNoActivityDash: "Last activity —",
  resultsRefreshed: "Data refreshed {date}.",
  resultsCountsError: "Could not load message counts.",
  resultsMessagesError: "Could not load campaign messages.",
  resultsNotStartedTitle: "No messages have been created for this campaign yet",
  resultsNotStartedDescription: "Messages are created when the campaign is approved.",
  resultsNoMessagesTitle: "No messages for this campaign",
  resultsNoMessagesDescription: "No message records were created at approval.",
  resultsViewCampaign: "View campaign",
  resultsCountsSr: "Campaign message counts",
  resultsDeliveryNote: "Provider acceptance does not mean delivery. Only confirmed statuses are shown.",
  resultsApprovedNotStarted: "Message processing has not started. Nothing has been sent to the provider yet.",
  resultsCancelled: "The campaign was cancelled on {date}. Messages that were not processed were cancelled.",
  resultsMessagesHeading: "Messages ({count})",
  resultsOpenMessages: "View in message log ↗",
  resultsOpenMessagesPlain: "View in message log",
  resultsClamped: "Showing the last page.",
  resultsMessagesForbiddenTitle: "You do not have permission to view message details.",
  resultsMessagesForbiddenDescription: "Only the counts are shown.",
  resultsLoadingCaption: "Campaign messages are loading.",
  resultsCaption: "Messages of campaign {name}, with status and last update time.",
  resultsCampaignFallback: "Campaign",
  resultsPageOf: "This page shows {shown} of {total}. The counts above cover all campaign messages.",
  resultsPager: "message",

  // Results counts
  resultsCountsTotal: "Total",
  resultsCountsPending: "Not started",
  resultsCountsUnconfirmed: "No delivery confirmation",
  resultsCountsDelivered: "Delivered",
  resultsCountsReview: "Needs review",
  resultsCountsCancelled: "Cancelled",
  resultsCountsSubmitting: "Submitting {count}",
  resultsCountsAccepted: "Provider accepted {count}",
  resultsCountsQueued: "Queued {count}",
  resultsCountsFailed: "Failed {count}",
  resultsCountsUnknown: "Unknown result {count}",

  // Results review panel
  reviewTitle: "Needs review ({count})",
  reviewFailedTitle: "Failed sends ({count})",
  reviewFailedBody:
    "The provider did not accept these messages. Check each message's failure reason, then create a new campaign after fixing the data.",
  reviewFailedLink: "View failed messages",
  reviewUnknownTitle: "Unknown result ({count})",
  reviewUnknownBody: "We could not confirm these messages arrived. They may have been delivered, and they are not retried automatically.",
  reviewUnknownLink: "View unknown messages",

  // Message preview
  previewTitle: "Message preview",
  previewCopyPhone: "Copy phone number",
  previewBodyAria: "Message body",
  previewAmount: "Amount",
  previewPeriods: "Periods",
  previewStudents: "Students",
  previewBalances: "Balances",
  previewChars: "Character count",
  previewWarnings: "Warnings for this recipient",
  previewPosition: "Recipient {index} of {total}",
  previewClose: "Close",
  previewPrev: "Previous",
  previewNext: "Next",
  previewPrevAria: "Previous recipient: {name}",
  previewNextAria: "Next recipient: {name}",
};

export type CampaignsCopy = typeof en;

export function campaignsCopy(locale: Locale): CampaignsCopy {
  return locale === "en" ? en : ar;
}

export function useCampaignsCopy(): CampaignsCopy {
  const { locale } = useI18n();
  return campaignsCopy(locale);
}

/** Honest English singular/plural for a bare noun phrase. */
export function plural(
  locale: Locale,
  count: number,
  one: string,
  many: string,
): string {
  return locale === "en" && count === 1 ? one : many;
}

/** Student count label: the detail response only carries a count. */
export function studentCountLabel(locale: Locale, count: number): string {
  if (count <= 0) return "—";
  if (locale === "en") {
    return `${count} ${count === 1 ? "student" : "students"}`;
  }
  if (count === 1) return "طالب واحد";
  if (count === 2) return "طالبان";
  return `${new Intl.NumberFormat("ar-EG").format(count)} طلاب`;
}

/** List separator for Arabic/English joined values. */
export function listSeparator(locale: Locale): string {
  return locale === "en" ? ", " : "، ";
}
