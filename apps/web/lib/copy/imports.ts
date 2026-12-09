"use client";

import { interpolate, useI18n, type Locale } from "@/lib/i18n";
import type { ImportErrorSummary, ImportIssue, ImportStatus } from "@/lib/api";

/**
 * Statements, imports, and guardian-resolution copy.
 *
 * `ar` is the source of truth; `en` is type-checked against its keys so a new
 * string cannot ship in only one language. English mode never falls back to
 * Arabic text: unknown backend values render their raw code or a neutral label.
 */
const ar = {
  // Shared
  retry: "إعادة المحاولة",
  cancel: "إلغاء",
  back: "رجوع",
  refresh: "تحديث",
  status: "الحالة",
  actions: "الإجراءات",
  notAvailable: "—",
  listSeparator: "، ",
  loading: "جارٍ التحميل…",

  // Statements list
  statementsTitle: "كشوف الأقساط",
  statementsSubtitle: "رفع الكشوف، مراجعة السجلات المستخرجة، ثم تأكيد الاستيراد.",
  uploadStatement: "رفع كشف جديد",
  summaryTotal: "الكشوف: {count}",
  summaryAwaiting: "بانتظار المراجعة: {count}",
  summaryLastUpload: "آخر رفع",
  importLog: "سجل الاستيراد",
  logCaption:
    "سجل عمليات استيراد الكشوف. الأحدث أولًا، مع الحالة وعدد الصفوف والملاحظات.",
  colFile: "الملف",
  colStatus: "الحالة",
  colRows: "الصفوف",
  colNotes: "الملاحظات",
  colUploadedAt: "تاريخ الرفع",
  colUploadedBy: "رفع بواسطة",
  colActions: "الإجراءات",
  errorsCount: "الأخطاء: {count}",
  validCount: "صالح {count}",
  invalidCount: "خطأ {count}",
  duplicateCount: "مكرر {count}",
  excludedCount: "مستثنى {count}",
  fileWarnings: "تحذيرات الملف: {count}",
  reviewAria: "مراجعة كشف {file}",
  continueAria: "متابعة كشف {file}",
  viewAria: "عرض كشف {file}",
  reviewAction: "مراجعة",
  continueAction: "متابعة",
  viewAction: "عرض",
  processingNow: "جارٍ المعالجة…",
  emptyFilteredTitle: "لا توجد كشوف بهذه الحالة",
  emptyFilteredDescription: "جرّب حالة أخرى.",
  emptyTitle: "لا توجد كشوف بعد",
  emptyDescription:
    "ارفع كشف Excel أو PDF لاستخراج السجلات المالية ومراجعتها قبل التأكيد.",
  viewAllStatements: "عرض كل الكشوف",
  loadingLog: "جارٍ تحميل السجل…",
  noRecords: "لا توجد سجلات",
  pageOf: "الصفحة {page} من {total}",
  previous: "السابق",
  next: "التالي",
  errorSession: "انتهت الجلسة. أعد تسجيل الدخول للمتابعة.",
  errorListForbidden: "لا تملك صلاحية عرض سجل الاستيراد. تواصل مع مدير النظام.",
  errorListLoad: "تعذر تحميل سجل الاستيراد.",

  // Upload wizard
  uploadTitle: "رفع كشف جديد",
  uploadSubtitle:
    "ارفع ملف Excel أو PDF، وسنختار الورقة الأنسب تلقائيًا، ثم راجع مطابقة الأعمدة قبل الاستخراج.",
  backToLog: "عودة للسجل",
  stepsAria: "خطوات رفع الكشف",
  stepFile: "الملف",
  stepSheet: "الورقة",
  stepColumns: "الأعمدة",
  stepExtraction: "الاستخراج",
  selectFileTitle: "ملف الكشف",
  beforeUpload: "قبل الرفع",
  beforeTip1: "استخدم كشفًا يحتوي على أعمدة واضحة لولي الأمر والهاتف والمتبقي.",
  beforeTip2:
    "إذا كان الملف يحتوي عدة أوراق، سنختار الورقة الأنسب تلقائيًا ويمكنك تغييرها.",
  beforeTip3: "يمكنك تعديل مطابقة الأعمدة قبل الاستخراج.",
  beforeTip4:
    "الكشوف الممسوحة ضوئيًا تُقرأ بمساعدة OCR، وتتطلب مراجعة يدوية قبل التأكيد.",
  noExtractionNotice: "لا يتم استخراج أي بيانات قبل تأكيد مطابقة الأعمدة.",
  uploadFile: "رفع الملف",
  uploading: "جارٍ الرفع…",
  uploadProgress: "تم رفع {percent}%",
  uploadProgressIndeterminate: "جارٍ رفع الملف…",
  uploadProgressAria: "تقدم رفع الملف",
  uploadedTitle: "تم رفع الملف",
  failedAnalyzeTitle: "تعذر تحليل الملف.",
  noRecordsCreated: "لم تُنشأ أي سجلات مالية.",
  uploadAnother: "رفع ملف آخر",
  viewImportDetails: "عرض تفاصيل الاستيراد",
  autoSheetBefore: "اخترنا الورقة",
  autoSheetMiddle: "تلقائيًا واستخرجنا الأسطر منها. إذا كانت ورقة أخرى تحتوي على جدول الأقساط، استخدم «تغيير الورقة» وسيُعاد الاستخراج.",
  missingFieldsBefore: "لم تُطابق بعض الحقول المطلوبة تلقائيًا (",
  missingFieldsAfter:
    "). يمكنك تحديدها يدويًا في خطوة مطابقة الأعمدة.",
  noRowsAuto: "لم تُستخرج أي أسطر تلقائيًا. اختر الورقة التي تحتوي على جدول الأقساط للمتابعة.",
  scannedNotice:
    "يبدو الملف ممسوحًا ضوئيًا وتعذر استخراج صفوف بمساعدة OCR. جرّب نسخة أوضح أو أدخل البيانات يدويًا.",
  continueToMapping: "متابعة إلى مطابقة الأعمدة",
  chooseSheet: "اختيار الورقة",
  changeSheet: "تغيير الورقة",
  chooseSheetTitle: "اختر الورقة التي تحتوي على جدول الأقساط",
  sheetHelpCount: "عدد الورقات في الملف: {count}.",
  sheetHelpCurrent: "الورقة المحددة حاليًا:",
  sheetHelpExtracted: "، وقد استُخرجت الأسطر الحالية منها",
  sheetHelpReprocess: ". اختيار ورقة أخرى يعيد الاستخراج ويستبدل الأسطر الحالية.",
  sheetHelpNone: "لم تُحدَّد ورقة بعد. اختر الورقة التي تحتوي على جدول الأقساط لبدء الاستخراج.",
  currentSheetBadge: "الورقة الحالية",
  sheetRowsExtracted: "تم استخراج الأسطر",
  chooseSheetRequired: "اختر ورقة للمتابعة.",
  reprocessNote: "سيُعاد استخراج الأسطر من الورقة الجديدة، وستُستبدل الأسطر الحالية.",
  analyzingFile: "جارٍ تحليل الملف…",
  extractThisSheet: "استخراج هذه الورقة",
  mappingSheetPrefix: "ورقة: {name} · ",
  rowsRead: "الأسطر المقروءة: {count}",
  scannedFileTitle: "الملف يبدو ممسوحًا ضوئيًا",
  noRowsTitle: "لم نستخرج أي سطر",
  scannedDescription:
    "تعذر استخراج صفوف من هذا الملف بمساعدة OCR. جرّب نسخة أوضح أو أدخل البيانات يدويًا.",
  emptySheetDescription: "الورقة لا تحتوي على بيانات أو أن الجدول غير واضح.",
  chooseAnotherSheet: "اختيار ورقة أخرى",
  cancelImport: "إلغاء الاستيراد",
  mappingTitle: "مطابقة الأعمدة",
  mappingHelpBefore: "اختر العمود المقابل لكل حقل. الحقول المعلّمة بـ",
  mappingHelpAfter: "مطلوبة.",
  reprocessWarning:
    "إعادة الاستخراج تستبدل الأسطر الحالية. التعديلات اليدوية على الأسطر الحالية ستُفقد.",
  startOver: "البدء من جديد",
  duplicateColumn: "لا يمكن استخدام العمود نفسه في أكثر من حقل.",
  chooseColumnFor: "اختر عمودًا لكل من: {fields}.",
  extractingRows: "جارٍ استخراج السجلات…",
  reExtract: "إعادة الاستخراج",
  extractRows: "استخراج السجلات",
  resultExtractedTitle: "تم استخراج الأسطر",
  rowsNeedFix: "توجد أسطر بأخطاء تحتاج تصحيحًا أو استثناءً قبل التأكيد.",
  editMapping: "تعديل مطابقة الأعمدة",
  openReview: "فتح المراجعة",
  duplicateDialogTitle: "هذا الملف مرفوع مسبقًا",
  duplicateDialogBefore: "الملف",
  duplicateDialogAfter: "مطابق لكشف سبق رفعه (نفس البصمة).",
  viewPreviousImport: "عرض الاستيراد السابق",
  uploadAnotherCopy: "رفع نسخة أخرى من الملف",
  duplicateReason: "سبب رفع الملف مرة أخرى",
  duplicateReasonPlaceholder: "مثال: تصحيح ملف رُفع بالخطأ.",
  duplicateReasonHint: "سيُسجَّل السبب في سجل العمليات.",
  uploadCopy: "رفع النسخة",
  duplicateReasonRequired: "اذكر سبب رفع الملف مرة أخرى.",
  errorUploadForbidden: "لا تملك صلاحية رفع الكشوف. تواصل مع مدير النظام.",
  errorUpload: "تعذر رفع الملف. حاول مرة أخرى.",
  errorResume: "تعذر استئناف هذا الاستيراد.",
  errorProcessSheet: "تعذرت معالجة ورقة العمل المحددة. حاول مرة أخرى.",
  errorExtract: "تعذر استخراج السجلات من الملف بهذا الربط. حاول مرة أخرى.",

  // Statement detail
  detailTitle: "تفاصيل الاستيراد",
  detailLoading: "جارٍ تحميل البيانات…",
  detailSubtitle: "ملف الكشف، الأعداد، والملاحظات.",
  errorNotFound: "لم نجد هذا الكشف. قد يكون الرابط قديمًا أو أن الكشف غير متاح لحسابك.",
  errorDetailForbidden: "لا تملك صلاحية عرض هذا الكشف.",
  errorDetailLoad: "تعذر تحميل تفاصيل الاستيراد.",
  backToLogLink: "العودة إلى السجل",
  breadcrumbAria: "مسار التصفح",
  noSheet: "بدون ورقة",
  pdfFile: "ملف PDF",
  uploadedOn: "رُفع {date}",
  byUser: "بواسطة {user}",
  viewOriginalFile: "عرض الملف الأصلي",
  viewOriginalFileAria: "عرض الملف الأصلي (يفتح في تبويب جديد)",
  reviewRows: "مراجعة الأسطر",
  confirmedBanner: "تم تأكيد الاستيراد. الأسطر المؤكدة: {count}. السجلات للعرض فقط.",
  cancelDone: "تم إلغاء الاستيراد. لن تُثبَّت أي أرصدة من هذا الكشف.",
  cancelFailed: "تعذر إلغاء الاستيراد. حاول مرة أخرى.",
  summarySheet: "ورقة: {name}",
  sheetsAvailable: "أوراق متاحة: {count}",
  noWarnings: "لا توجد تحذيرات على هذا الكشف.",
  totalsByCurrency: "الإجماليات حسب العملة",
  uploadedBy: "رفع بواسطة",
  uploadedAt: "تاريخ الرفع",
  confirmedAt: "تاريخ التأكيد",
  confirmedBy: "أكّد بواسطة",
  idLabel: "المعرّف",
  copyIdAria: "نسخ معرّف الدفعة",
  copied: "نُسخ",
  copy: "نسخ",
  cancelledAt: "تاريخ الإلغاء",
  lastUpdated: "آخر تحديث",
  sourceFile: "الملف المصدر",
  viewFile: "عرض الملف",
  statusAndWarnings: "الحالة والتحذيرات",
  failureReason: "سبب الفشل",
  duplicateReasonLabel: "سبب رفع نسخة مكررة:",
  mappingUsed: "مطابقة الأعمدة المستخدمة",
  mappingCaption: "ربط حقول النظام بأعمدة الملف المصدر",
  fieldColumn: "الحقل",
  fileColumn: "العمود في الملف",
  notMapped: "— (غير مطابق)",
  cancelDialogTitle: "إلغاء الاستيراد؟",
  cancelDialogBefore: "لن تُنشأ أي سجلات مالية. سيبقى الكشف في السجل بحالة «ملغى». سيتم إلغاء استيراد",
  cancelling: "جارٍ الإلغاء…",

  // Review
  reviewTitle: "مراجعة الاستيراد",
  reviewSubtitle: "راجع الأسطر، صحّح الأخطاء أو استثنِها، ثم أكّد الاستيراد.",
  reviewLoading: "جارٍ تحميل تفاصيل الكشف…",
  reviewErrorSubtitle: "مراجعة وتعديل الأسطر قبل التأكيد.",
  errorReviewForbidden: "لا تملك صلاحية مراجعة هذا الكشف.",
  errorReviewLoad: "تعذر تحميل بيانات الاستيراد.",
  reviewBreadcrumb: "مراجعة",
  changeMapping: "تغيير مطابقة الأعمدة",
  details: "التفاصيل",
  rowsCountSummary: "الأسطر: {count}",
  confirmedTitle: "تم تأكيد هذا الاستيراد. السجلات للعرض فقط.",
  confirmedAtPrefix: "تم التأكيد في",
  cancelledTitle: "أُلغي هذا الاستيراد. لم تُنشأ أي سجلات مالية.",
  failedTitle: "تعذر تحليل الملف",
  processingSection: "جارٍ تحليل الملف…",
  uploadedSection: "لا توجد أسطر للمراجعة بعد. أكمل اختيار الورقة أولًا.",
  countsTitle: "أعداد الأسطر",
  rowsTitle: "أسطر الكشف",
  rowsCaption: "أسطر كشف {file}",
  confirmedFooter:
    "تحتفظ هذه الصفحة بالعرض فقط بعد التأكيد. عدّلت الأسطر قبل التأكيد؟ راجع التفاصيل وسجل العمليات.",
  guardianChecking: "جارٍ التحقق من مطابقات أولياء الأمور…",
  guardianSummaryPrefix: "مطابقة أولياء الأمور:",
  filterLabel: "الحالة",
  filterAll: "الكل",
  filterValid: "صالحة",
  filterWarning: "تحذيرات",
  filterInvalid: "أخطاء",
  filterExcluded: "مستثناة",
  searchLabel: "بحث",
  searchPlaceholder: "ابحث باسم ولي الأمر أو رقم الهاتف",
  searchAria: "بحث",
  clearFilters: "مسح عوامل التصفية",
  refreshRows: "تحديث الأسطر",
  selectAllTitle: "تحديد كل الأسطر في هذه الصفحة",
  selectRowTitle: "تحديد السطر",
  selectRowAria: "تحديد السطر {row}",
  colGuardian: "ولي الأمر",
  colPhone: "الهاتف",
  colStudent: "الطالب",
  colRemaining: "المتبقي",
  colPaid: "المدفوع",
  colCurrency: "العملة",
  colSource: "المصدر",
  rowActions: "إجراءات السطر",
  periodLabel: "الفصل: {period}",
  guardianLoadError: "تعذر تحميل مطابقات أولياء الأمور.",
  editingWarning: "احفظ التعديل أو ألغِه قبل تغيير التصفية أو الصفحة.",
  noMatchRows: "لا توجد أسطر مطابقة. جرّب حالة أخرى أو امسح البحث.",
  noRows: "لم نستخرج أسطرًا من هذا الملف.",
  rowErrorCount: "الأخطاء: {count}",
  rowWarningCount: "التحذيرات: {count}",
  sourceWithPage: "صفحة {page} · صف {row}",
  sourceRowOnly: "صف {row}",
  guardianNameAria: "اسم ولي الأمر للصف {row}",
  phoneAria: "رقم الهاتف للصف {row}",
  studentAria: "اسم الطالب للصف {row}",
  remainingAria: "المتبقي للصف {row}",
  paidAria: "المدفوع للصف {row}",
  currencyAria: "العملة للصف {row}",
  saveRecordAria: "حفظ السجل {name}",
  saveTitle: "حفظ",
  cancelEditAria: "إلغاء التعديل",
  cancelTitle: "إلغاء",
  editRecordAria: "تعديل سجل {name}",
  editTitle: "تعديل",
  restoreRecordAria: "استعادة السجل {name}",
  excludeRecordAria: "استثناء السجل {name}",
  restoreTitle: "استعادة",
  excludeTitle: "استثناء",
  guardianActionAria: "تحديد ولي الأمر للسطر {row}",
  guardianActionTitle: "تحديد ولي الأمر",
  noRowActions: "—",
  confirmBarTitle: "تأكيد الاستيراد",
  importableCount: "للاستيراد {count}",
  excludedCountShort: "مستثناة {count}",
  warningsCountShort: "تحذيرات {count}",
  acknowledgeWarnings: "راجعت التحذيرات وأفهم أن السجلات ستُستورد كما هي.",
  blockedInvalid: "لا يمكن التأكيد: {count} سجل به أخطاء. صحّحها أو استثنِها.",
  blockedInvalidPage: "لا يمكن التأكيد: يوجد سجل به أخطاء في هذه الصفحة. صحّحه أو استثنِه.",
  blockedAcknowledge: "أكّد أنك راجعت التحذيرات للمتابعة.",
  blockedChecking: "جارٍ التحقق من التحذيرات…",
  blockedNothing: "لا توجد سجلات قابلة للتأكيد. استعد سجلًا واحدًا على الأقل.",
  blockedSaving: "جارٍ حفظ التعديل…",
  blockedConfirming: "جارٍ التأكيد…",
  viewErrors: "عرض الأخطاء",
  confirmButton: "تأكيد الاستيراد",
  confirming: "جارٍ التأكيد…",
  confirmDialogTitle: "تأكيد الاستيراد",
  confirmDialogBefore: "سيتم إنشاء سجلات مالية من أسطر",
  confirmDialogSheet: "«{name}»",
  confirmDialogFile: "هذا الملف",
  confirmDialogMiddle: "في ملف",
  confirmDialogAfter: "لا يمكن التراجع عن التأكيد.",
  dialogRows: "الأسطر",
  dialogImportable: "للاستيراد",
  dialogExcluded: "المستثناة",
  dialogWarnings: "التحذيرات",
  ambiguousNotConfirmed: "لم يتم تأكيد الاستيراد.",
  ambiguousNeedResolution: "{rows} تحديد ولي الأمر قبل التأكيد.",
  ambiguousSingle: "يوجد سطر يحتاج تحديد ولي الأمر قبل التأكيد.",
  showAffectedRows: "عرض الأسطر المتأثرة",
  confirmAndCreate: "تأكيد وإنشاء السجلات",
  bulkBusyLabel: "جارٍ تحديث الأسطر…",
  originalPrefix: "الأصل:",
  noticeEditFirst: "احفظ التعديل أو ألغِه أولًا.",
  noticeRowUpdated: "تم تحديث السجل وأُعيد التحقق منه.",
  noticeRowRestored: "تمت استعادة السجل.",
  noticeRowExcluded: "تم استثناء السجل. لن يدخل أي حملة.",
  noticeGuardianSaved: "تم حفظ تحديد ولي الأمر لهذا السطر.",
  noticeSearch: "عرضنا نتائج البحث عن ولي الأمر المتأثر.",
  errorSaveRow: "تعذر حفظ تعديلات السجل.",
  errorToggleExclusion: "تعذر تغيير حالة استثناء السجل.",
  errorConfirm: "تعذر تأكيد الاستيراد.",
  errorRowsLoad: "تعذر تحميل أسطر الكشف.",
  errorGuardiansLoad: "تعذر تحميل مطابقات أولياء الأمور.",
  errorGuardianSave: "تعذر حفظ تحديد ولي الأمر.",
  errorBulk: "تعذر تحديث استثناء الأسطر.",
  bulkTargetInvalid: "الصفوف غير الصالحة",
  bulkTargetSelected: "الأسطر المحددة",
  bulkNoticeCounts: " المستثناة الآن {excluded} من {total}.",
  bulkNoticeExcluded: "تم استثناء {target}.",
  bulkNoticeRestored: "تمت استعادة {target}.",
  bulkTitleInvalid: "استثناء الصفوف غير الصالحة ({count})؟",
  bulkTitleRestore: "استعادة {rows}؟",
  bulkTitleExclude: "استثناء {rows}؟",
  bulkDescInvalid:
    "سيُستثنى كل سطر به أخطاء في هذا الكشف، وليس في هذه الصفحة فقط. راجع الأسطر قبل المتابعة.",
  bulkDescRestore:
    "ستعود الأسطر المحددة إلى الاستيراد عند التأكيد. يمكنك استثناءها مجددًا قبل التأكيد.",
  bulkDescExclude: "لن تدخل الأسطر المحددة أي حملة. يمكنك استعادتها قبل التأكيد.",
  bulkConfirmInvalid: "استثناء الصفوف غير الصالحة",
  bulkConfirmRestore: "استعادة المحدد",
  bulkConfirmExclude: "استثناء المحدد",

  // Import status
  statusUploaded: "تم الرفع",
  statusProcessing: "قيد المعالجة",
  statusReviewRequired: "بانتظار المراجعة",
  statusReadyToConfirm: "جاهز للتأكيد",
  statusConfirmed: "مؤكد",
  statusFailed: "فشل الاستيراد",
  statusCancelled: "ملغى",
  statusAll: "كل الحالات",

  // Staged row status
  rowValid: "صالح",
  rowWarning: "تحذير",
  rowInvalid: "خطأ",
  rowExcluded: "مستبعد",

  // Field labels
  fieldGuardianName: "اسم ولي الأمر",
  fieldGuardianPhone: "رقم الهاتف",
  fieldStudentName: "اسم الطالب",
  fieldTotalFee: "إجمالي القسط",
  fieldAmountPaid: "المدفوع",
  fieldRemainingBalance: "المتبقي",
  fieldCurrency: "العملة",
  fieldFeePeriod: "الفترة",

  // File dropzone
  fileUnsupported: "هذا النوع غير مدعوم. المسموح: Excel (.xlsx) أو PDF.",
  fileEmpty: "الملف فارغ. اختر ملفًا يحتوي على بيانات.",
  fileTooLarge: "حجم الملف أكبر من الحد المسموح ({mb} ميغابايت).",
  fileOneAtATime: "ارفع ملفًا واحدًا في كل مرة.",
  removeFile: "إزالة الملف",
  dropzoneHint: "أسقط ملف الكشف هنا أو اختره من جهازك",
  acceptedTypes: "Excel (.xlsx) أو PDF",
  upToMb: "حتى {mb} ميغابايت",
  chooseFile: "اختيار ملف",
  chooseFileAria: "اختيار ملف الكشف",
  sizeBytes: "{count} بايت",
  sizeKb: "{count} ك.ب",
  sizeMb: "{count} م.ب",

  // Mapping table
  reqRequired: "مطلوب",
  reqReminder: "للتذكير",
  reqOptional: "اختياري",
  mappingTableCaption: "مطابقة أعمدة الملف بالحقول المعتمدة. الحقول المعلّمة بـ * مطلوبة.",
  colField: "الحقل",
  colRequirement: "المتطلب",
  colFileColumn: "عمود الملف",
  colSuggestion: "الاقتراح",
  optionNone: "لا شيء",
  optionManual: "عمود غير مدرج…",
  manualColumnLabel: "اسم العمود في الملف",
  manualColumnPlaceholder: "انسخ عنوان العمود كما يظهر في الملف.",
  manualColumnHint: "انسخ عنوان العمود كما يظهر في الملف.",
  duplicateUsedBefore: "هذا العمود مستخدم بالفعل في «",
  duplicateUsedAfter: "».",
  otherField: "حقل آخر",
  autoMatched: "مطابقة تلقائية",
  manualMatch: "يدوي",
  noPhoneNote: "بدون رقم هاتف يبقى السجل المالي، لكنه لا يصلح لرسائل التذكير.",
  noHeaders: "لم تُقرأ أي أعمدة من الملف بعد. اختر ورقة العمل أولًا ثم أعد المحاولة.",

  // Import counts
  countRows: "الأسطر",
  countValid: "صالحة",
  countWarnings: "بها تحذيرات",
  countErrors: "بها أخطاء",
  countDuplicates: "مكررة",
  countExcluded: "مستثناة",

  // Pager
  pagerShowing: "عرض {from}–{to} من {total}",
  pagerEmpty: "لا توجد {label}",
  pagerPreviousAria: "الصفحة السابقة",
  pagerNextAria: "الصفحة التالية",
  recordNoun: "سجلات",
  rowNoun: "أسطر",
  rowsOne: "سطر واحد",
  rowsTwo: "سطرين",
  rowsFew: "{count} أسطر",
  rowsMany: "{count} سطرًا",
  needsOne: "سطر واحد يحتاج",
  needsTwo: "سطران يحتاجان",
  needsFew: "{count} أسطر تحتاج",
  needsMany: "{count} سطرًا يحتاج",

  // Bulk exclusion bar
  bulkGroupAria: "إجراءات جماعية على الأسطر",
  bulkSelectedBefore: "المحدد",
  bulkSelectedMiddle: "من {count} في هذه الصفحة",
  clearSelection: "مسح التحديد",
  excludeSelected: "استثناء المحدد",
  restoreSelected: "استعادة المحدد",
  excludeInvalidTitle: "يشمل كل سطر به أخطاء في هذا الكشف",
  excludeInvalid: "استثناء الصفوف غير الصالحة",

  // Ambiguous guardian notice
  ambiguityTitle: "لم يتم تأكيد الاستيراد.",
  ambiguityBodyBefore: "{rows} تحديد ولي الأمر. حدد ولي الأمر لكل سطر متأثر ثم أعد التأكيد.",
  hide: "إخفاء",
  rowWithoutName: "سطر بدون اسم",
  viewRow: "عرض السطر",
  viewRowTitle: "يفتح السطر إن كان في هذه الصفحة، أو يبحث باسم ولي الأمر",
  resolveGuardian: "تحديد ولي الأمر",
  moreRows: "و {count} سطور أخرى.",
  ambiguityEmptyHelp: "افتح الأسطر المتأثرة من الجدول وحدد ولي الأمر من عمود الإجراءات.",

  // Guardian status / matching
  guardianExactLabel: "تطابق تام",
  guardianExactHint: "هناك مرشح واحد واضح لهذا السطر.",
  guardianSameNameLabel: "اسم متطابق",
  guardianSameNameHint: "الاسم يطابق أكثر من سجل. راجع الهاتف أو اختر السجل الصحيح.",
  guardianSharedPhoneLabel: "هاتف مشترك",
  guardianSharedPhoneHint: "الهاتف مسجل لأكثر من ولي أمر. اختر السجل الصحيح.",
  guardianAmbiguousLabel: "ملتبس",
  guardianAmbiguousHint:
    "أكثر من مرشح محتمل، لذلك لا يتوفر الربط التلقائي. حدد ولي الأمر يدويًا.",
  guardianManualLabel: "تحديد يدوي",
  guardianManualHint: "لا يوجد مرشح واضح. اربط ولي أمر موجودًا أو أنشئ سجلًا جديدًا.",
  matchExact: "تطابق تام",
  matchName: "تطابق الاسم",
  matchPhone: "تطابق الهاتف",

  // Guardian dialog
  modeAuto: "ربط تلقائي",
  modeAutoDescription: "يختار الخادم ولي الأمر المطابق تلقائيًا.",
  modeLink: "ربط ولي أمر موجود",
  modeLinkDescription: "اختر أحد السجلات المرشحة أدناه.",
  modeCreate: "إنشاء ولي أمر جديد",
  modeCreateDescription: "إنشاء سجل جديد من بيانات هذا السطر.",
  guardianDialogTitle: "تحديد ولي الأمر",
  guardianLabel: "ولي الأمر:",
  currentSelection: "المحدد حاليًا:",
  methodLegend: "طريقة التحديد",
  autoUnavailable: "غير متاح: يوجد أكثر من مرشح محتمل.",
  noCandidates: "لا يوجد مرشحون مطابقون لهذا السطر.",
  candidatesLegend: "السجلات المرشحة ({count})",
  currentSelectionBadge: "المحدد حاليًا",
  saving: "جارٍ الحفظ…",
  saveGuardian: "حفظ تحديد ولي الأمر",

  // Issue list
  issueExcludedSr: " (سجل مستبعد — لا يمنع التأكيد)",
  issueErrorSr: " (خطأ مانع للتأكيد)",
  issueWarningSr: " (تحذير)",
  showAllIssues: "عرض كل الملاحظات ({count})",
  genericIssue: "ملاحظة من عملية الاستيراد.",
  guardianNeedsDecisionSr: " — اسم ولي الأمر يحتاج تحديدًا",

  // Issue codes (short labels)
  shortMissing: "مفقود",
  shortInvalid: "غير صالح",

  // Import error codes
  codeMissingGuardian: "اسم ولي الأمر مفقود",
  codeMissingBalance: "الرصيد المتبقي مفقود",
  codeNegativeBalance: "الرصيد المتبقي سالب",
  codeMissingCurrency: "العملة مفقودة",
  codeAmbiguousMoney: "قيمة مالية غير واضحة",
  codeDuplicateRow: "صف مكرر",
  genericFailure: "تعذر تحليل الملف.",
};

export type ImportsCopyKey = keyof typeof ar;

const en: Record<ImportsCopyKey, string> = {
  // Shared
  retry: "Try again",
  cancel: "Cancel",
  back: "Back",
  refresh: "Refresh",
  status: "Status",
  actions: "Actions",
  notAvailable: "—",
  listSeparator: ", ",
  loading: "Loading…",

  // Statements list
  statementsTitle: "Statements",
  statementsSubtitle: "Upload statements, review the extracted records, then confirm the import.",
  uploadStatement: "Upload statement",
  summaryTotal: "Statements: {count}",
  summaryAwaiting: "Awaiting review: {count}",
  summaryLastUpload: "Last upload",
  importLog: "Import log",
  logCaption:
    "Statement import history. Newest first, with status, row counts, and notes.",
  colFile: "File",
  colStatus: "Status",
  colRows: "Rows",
  colNotes: "Notes",
  colUploadedAt: "Uploaded",
  colUploadedBy: "Uploaded by",
  colActions: "Actions",
  errorsCount: "Errors: {count}",
  validCount: "Valid {count}",
  invalidCount: "Errors {count}",
  duplicateCount: "Duplicates {count}",
  excludedCount: "Excluded {count}",
  fileWarnings: "File warnings: {count}",
  reviewAria: "Review statement {file}",
  continueAria: "Continue statement {file}",
  viewAria: "View statement {file}",
  reviewAction: "Review",
  continueAction: "Continue",
  viewAction: "View",
  processingNow: "Processing…",
  emptyFilteredTitle: "No statements with this status",
  emptyFilteredDescription: "Try another status.",
  emptyTitle: "No statements yet",
  emptyDescription:
    "Upload an Excel or PDF statement to extract the financial records and review them before confirming.",
  viewAllStatements: "View all statements",
  loadingLog: "Loading the log…",
  noRecords: "No records",
  pageOf: "Page {page} of {total}",
  previous: "Previous",
  next: "Next",
  errorSession: "Your session has expired. Sign in again to continue.",
  errorListForbidden: "You do not have permission to view the import log. Contact your administrator.",
  errorListLoad: "Could not load the import log.",

  // Upload wizard
  uploadTitle: "Upload a statement",
  uploadSubtitle:
    "Upload an Excel or PDF file. We pick the most likely sheet automatically, then you review the column mapping before extraction.",
  backToLog: "Back to the log",
  stepsAria: "Statement upload steps",
  stepFile: "File",
  stepSheet: "Sheet",
  stepColumns: "Columns",
  stepExtraction: "Extraction",
  selectFileTitle: "Statement file",
  beforeUpload: "Before you upload",
  beforeTip1: "Use a statement with clear guardian, phone, and remaining-balance columns.",
  beforeTip2:
    "If the file has several sheets, we pick the most likely one automatically and you can change it.",
  beforeTip3: "You can adjust the column mapping before extraction.",
  beforeTip4:
    "Scanned statements are read with OCR help and need a manual review before confirming.",
  noExtractionNotice: "No data is extracted until you confirm the column mapping.",
  uploadFile: "Upload file",
  uploading: "Uploading…",
  uploadProgress: "{percent}% uploaded",
  uploadProgressIndeterminate: "Uploading the file…",
  uploadProgressAria: "File upload progress",
  uploadedTitle: "File uploaded",
  failedAnalyzeTitle: "The file could not be read.",
  noRecordsCreated: "No financial records were created.",
  uploadAnother: "Upload another file",
  viewImportDetails: "View import details",
  autoSheetBefore: "We picked the sheet",
  autoSheetMiddle:
    "automatically and extracted rows from it. If another sheet holds the fee table, use “Change sheet” and extraction runs again.",
  missingFieldsBefore: "Some required fields were not matched automatically (",
  missingFieldsAfter: "). You can set them manually in the column mapping step.",
  noRowsAuto:
    "No rows were extracted automatically. Choose the sheet that holds the fee table to continue.",
  scannedNotice:
    "The file looks like a scanned document and OCR could not extract rows. Try a clearer copy or enter the data manually.",
  continueToMapping: "Continue to column mapping",
  chooseSheet: "Choose sheet",
  changeSheet: "Change sheet",
  chooseSheetTitle: "Choose the sheet that holds the fee table",
  sheetHelpCount: "Sheets in the file: {count}.",
  sheetHelpCurrent: "Current sheet:",
  sheetHelpExtracted: ", and the current rows were extracted from it",
  sheetHelpReprocess: ". Choosing another sheet extracts again and replaces the current rows.",
  sheetHelpNone: "No sheet has been chosen yet. Choose the sheet that holds the fee table to start extracting.",
  currentSheetBadge: "Current sheet",
  sheetRowsExtracted: "Rows extracted",
  chooseSheetRequired: "Choose a sheet to continue.",
  reprocessNote: "Rows will be extracted from the new sheet and the current rows will be replaced.",
  analyzingFile: "Reading the file…",
  extractThisSheet: "Extract this sheet",
  mappingSheetPrefix: "Sheet: {name} · ",
  rowsRead: "Rows read: {count}",
  scannedFileTitle: "The file looks like a scanned document",
  noRowsTitle: "No rows extracted",
  scannedDescription:
    "OCR could not extract rows from this file. Try a clearer copy or enter the data manually.",
  emptySheetDescription: "The sheet has no data, or the table is not clear enough.",
  chooseAnotherSheet: "Choose another sheet",
  cancelImport: "Cancel import",
  mappingTitle: "Column mapping",
  mappingHelpBefore: "Choose the matching column for each field. Fields marked",
  mappingHelpAfter: "are required.",
  reprocessWarning:
    "Extracting again replaces the current rows. Manual edits to the current rows will be lost.",
  startOver: "Start over",
  duplicateColumn: "The same column cannot be used for more than one field.",
  chooseColumnFor: "Choose a column for: {fields}.",
  extractingRows: "Extracting records…",
  reExtract: "Extract again",
  extractRows: "Extract records",
  resultExtractedTitle: "Rows extracted",
  rowsNeedFix: "Some rows have errors that must be fixed or excluded before confirming.",
  editMapping: "Edit column mapping",
  openReview: "Open review",
  duplicateDialogTitle: "This file was uploaded before",
  duplicateDialogBefore: "The file",
  duplicateDialogAfter: "matches a statement uploaded earlier (same fingerprint).",
  viewPreviousImport: "View the earlier import",
  uploadAnotherCopy: "Upload another copy of the file",
  duplicateReason: "Reason for uploading the file again",
  duplicateReasonPlaceholder: "Example: correcting a file uploaded by mistake.",
  duplicateReasonHint: "The reason is recorded in the audit log.",
  uploadCopy: "Upload the copy",
  duplicateReasonRequired: "Enter the reason for uploading the file again.",
  errorUploadForbidden: "You do not have permission to upload statements. Contact your administrator.",
  errorUpload: "The file could not be uploaded. Try again.",
  errorResume: "This import could not be resumed.",
  errorProcessSheet: "The selected worksheet could not be processed. Try again.",
  errorExtract: "Records could not be extracted with this mapping. Try again.",

  // Statement detail
  detailTitle: "Import details",
  detailLoading: "Loading the data…",
  detailSubtitle: "Statement file, counts, and notes.",
  errorNotFound: "We could not find this statement. The link may be old, or the statement is not available to your account.",
  errorDetailForbidden: "You do not have permission to view this statement.",
  errorDetailLoad: "Could not load the import details.",
  backToLogLink: "Back to the log",
  breadcrumbAria: "Breadcrumb",
  noSheet: "No sheet",
  pdfFile: "PDF file",
  uploadedOn: "Uploaded {date}",
  byUser: "by {user}",
  viewOriginalFile: "View original file",
  viewOriginalFileAria: "View the original file (opens in a new tab)",
  reviewRows: "Review rows",
  confirmedBanner: "Import confirmed. Confirmed rows: {count}. Records are read-only.",
  cancelDone: "The import was cancelled. No balances will be posted from this statement.",
  cancelFailed: "The import could not be cancelled. Try again.",
  summarySheet: "Sheet: {name}",
  sheetsAvailable: "Sheets available: {count}",
  noWarnings: "This statement has no warnings.",
  totalsByCurrency: "Totals by currency",
  uploadedBy: "Uploaded by",
  uploadedAt: "Uploaded",
  confirmedAt: "Confirmed",
  confirmedBy: "Confirmed by",
  idLabel: "ID",
  copyIdAria: "Copy the batch ID",
  copied: "Copied",
  copy: "Copy",
  cancelledAt: "Cancelled",
  lastUpdated: "Last updated",
  sourceFile: "Source file",
  viewFile: "View file",
  statusAndWarnings: "Status and warnings",
  failureReason: "Failure reason",
  duplicateReasonLabel: "Reason for the duplicate upload:",
  mappingUsed: "Column mapping used",
  mappingCaption: "System fields mapped to source-file columns",
  fieldColumn: "Field",
  fileColumn: "File column",
  notMapped: "— (not mapped)",
  cancelDialogTitle: "Cancel the import?",
  cancelDialogBefore:
    "No financial records will be created. The statement stays in the log as “Cancelled”. This cancels the import of",
  cancelling: "Cancelling…",

  // Review
  reviewTitle: "Review import",
  reviewSubtitle: "Review the rows, fix or exclude errors, then confirm the import.",
  reviewLoading: "Loading the statement details…",
  reviewErrorSubtitle: "Review and edit the rows before confirming.",
  errorReviewForbidden: "You do not have permission to review this statement.",
  errorReviewLoad: "Could not load the import data.",
  reviewBreadcrumb: "Review",
  changeMapping: "Change column mapping",
  details: "Details",
  rowsCountSummary: "Rows: {count}",
  confirmedTitle: "This import is confirmed. Records are read-only.",
  confirmedAtPrefix: "Confirmed on",
  cancelledTitle: "This import was cancelled. No financial records were created.",
  failedTitle: "The file could not be read",
  processingSection: "Reading the file…",
  uploadedSection: "No rows to review yet. Finish choosing the sheet first.",
  countsTitle: "Row counts",
  rowsTitle: "Statement rows",
  rowsCaption: "Rows of statement {file}",
  confirmedFooter:
    "This page is read-only after confirmation. Edited rows before confirming? Check the details and the audit log.",
  guardianChecking: "Checking guardian matches…",
  guardianSummaryPrefix: "Guardian matching:",
  filterLabel: "Status",
  filterAll: "All",
  filterValid: "Valid",
  filterWarning: "Warnings",
  filterInvalid: "Errors",
  filterExcluded: "Excluded",
  searchLabel: "Search",
  searchPlaceholder: "Search by guardian name or phone number",
  searchAria: "Search",
  clearFilters: "Clear filters",
  refreshRows: "Refresh rows",
  selectAllTitle: "Select all rows on this page",
  selectRowTitle: "Select row",
  selectRowAria: "Select row {row}",
  colGuardian: "Guardian",
  colPhone: "Phone",
  colStudent: "Student",
  colRemaining: "Remaining",
  colPaid: "Paid",
  colCurrency: "Currency",
  colSource: "Source",
  rowActions: "Row actions",
  periodLabel: "Term: {period}",
  guardianLoadError: "Could not load guardian matches.",
  editingWarning: "Save or cancel the edit before changing the filter or page.",
  noMatchRows: "No matching rows. Try another status or clear the search.",
  noRows: "No rows were extracted from this file.",
  rowErrorCount: "Errors: {count}",
  rowWarningCount: "Warnings: {count}",
  sourceWithPage: "Page {page} · Row {row}",
  sourceRowOnly: "Row {row}",
  guardianNameAria: "Guardian name for row {row}",
  phoneAria: "Phone number for row {row}",
  studentAria: "Student name for row {row}",
  remainingAria: "Remaining balance for row {row}",
  paidAria: "Amount paid for row {row}",
  currencyAria: "Currency for row {row}",
  saveRecordAria: "Save record {name}",
  saveTitle: "Save",
  cancelEditAria: "Cancel the edit",
  cancelTitle: "Cancel",
  editRecordAria: "Edit record {name}",
  editTitle: "Edit",
  restoreRecordAria: "Restore record {name}",
  excludeRecordAria: "Exclude record {name}",
  restoreTitle: "Restore",
  excludeTitle: "Exclude",
  guardianActionAria: "Resolve the guardian for row {row}",
  guardianActionTitle: "Resolve guardian",
  noRowActions: "—",
  confirmBarTitle: "Confirm import",
  importableCount: "To import {count}",
  excludedCountShort: "Excluded {count}",
  warningsCountShort: "Warnings {count}",
  acknowledgeWarnings: "I reviewed the warnings and understand the records will be imported as they are.",
  blockedInvalid: "Cannot confirm: {count} records have errors. Fix or exclude them.",
  blockedInvalidPage: "Cannot confirm: a record on this page has errors. Fix or exclude it.",
  blockedAcknowledge: "Acknowledge the warnings to continue.",
  blockedChecking: "Checking the warnings…",
  blockedNothing: "No records can be confirmed. Restore at least one record.",
  blockedSaving: "Saving the edit…",
  blockedConfirming: "Confirming…",
  viewErrors: "View errors",
  confirmButton: "Confirm import",
  confirming: "Confirming…",
  confirmDialogTitle: "Confirm import",
  confirmDialogBefore: "Financial records will be created from the rows of",
  confirmDialogSheet: "“{name}”",
  confirmDialogFile: "this file",
  confirmDialogMiddle: "in",
  confirmDialogAfter: "Confirmation cannot be undone.",
  dialogRows: "Rows",
  dialogImportable: "To import",
  dialogExcluded: "Excluded",
  dialogWarnings: "Warnings",
  ambiguousNotConfirmed: "The import was not confirmed.",
  ambiguousNeedResolution: "{rows} a guardian decision before confirming.",
  ambiguousSingle: "One row needs a guardian decision before confirming.",
  showAffectedRows: "Show affected rows",
  confirmAndCreate: "Confirm and create records",
  bulkBusyLabel: "Updating rows…",
  originalPrefix: "Original:",
  noticeEditFirst: "Save or cancel the edit first.",
  noticeRowUpdated: "The record was updated and revalidated.",
  noticeRowRestored: "The record was restored.",
  noticeRowExcluded: "The record was excluded. It will not join any campaign.",
  noticeGuardianSaved: "The guardian decision was saved for this row.",
  noticeSearch: "Showing search results for the affected guardian.",
  errorSaveRow: "Could not save the record changes.",
  errorToggleExclusion: "Could not change the record exclusion state.",
  errorConfirm: "Could not confirm the import.",
  errorRowsLoad: "Could not load the statement rows.",
  errorGuardiansLoad: "Could not load guardian matches.",
  errorGuardianSave: "Could not save the guardian decision.",
  errorBulk: "Could not update row exclusion.",
  bulkTargetInvalid: "invalid rows",
  bulkTargetSelected: "selected rows",
  bulkNoticeCounts: " Excluded now {excluded} of {total}.",
  bulkNoticeExcluded: "Excluded {target}.",
  bulkNoticeRestored: "Restored {target}.",
  bulkTitleInvalid: "Exclude the invalid rows ({count})?",
  bulkTitleRestore: "Restore {rows}?",
  bulkTitleExclude: "Exclude {rows}?",
  bulkDescInvalid:
    "Every row with errors in this statement will be excluded, not only on this page. Review the rows before continuing.",
  bulkDescRestore:
    "The selected rows will return to the import when you confirm. You can exclude them again before confirming.",
  bulkDescExclude: "The selected rows will not join any campaign. You can restore them before confirming.",
  bulkConfirmInvalid: "Exclude invalid rows",
  bulkConfirmRestore: "Restore selected",
  bulkConfirmExclude: "Exclude selected",

  // Import status
  statusUploaded: "Uploaded",
  statusProcessing: "Processing",
  statusReviewRequired: "Awaiting review",
  statusReadyToConfirm: "Ready to confirm",
  statusConfirmed: "Confirmed",
  statusFailed: "Import failed",
  statusCancelled: "Cancelled",
  statusAll: "All statuses",

  // Staged row status
  rowValid: "Valid",
  rowWarning: "Warning",
  rowInvalid: "Error",
  rowExcluded: "Excluded",

  // Field labels
  fieldGuardianName: "Guardian name",
  fieldGuardianPhone: "Phone number",
  fieldStudentName: "Student name",
  fieldTotalFee: "Total fee",
  fieldAmountPaid: "Amount paid",
  fieldRemainingBalance: "Remaining",
  fieldCurrency: "Currency",
  fieldFeePeriod: "Period",

  // File dropzone
  fileUnsupported: "This type is not supported. Allowed: Excel (.xlsx) or PDF.",
  fileEmpty: "The file is empty. Choose a file that contains data.",
  fileTooLarge: "The file is larger than the allowed limit ({mb} MB).",
  fileOneAtATime: "Upload one file at a time.",
  removeFile: "Remove file",
  dropzoneHint: "Drop the statement file here or choose it from your device",
  acceptedTypes: "Excel (.xlsx) or PDF",
  upToMb: "up to {mb} MB",
  chooseFile: "Choose file",
  chooseFileAria: "Choose the statement file",
  sizeBytes: "{count} bytes",
  sizeKb: "{count} KB",
  sizeMb: "{count} MB",

  // Mapping table
  reqRequired: "Required",
  reqReminder: "For reminders",
  reqOptional: "Optional",
  mappingTableCaption: "Maps file columns to approved fields. Fields marked * are required.",
  colField: "Field",
  colRequirement: "Requirement",
  colFileColumn: "File column",
  colSuggestion: "Suggestion",
  optionNone: "None",
  optionManual: "Column not listed…",
  manualColumnLabel: "Column name in the file",
  manualColumnPlaceholder: "Copy the column header as it appears in the file.",
  manualColumnHint: "Copy the column header as it appears in the file.",
  duplicateUsedBefore: "This column is already used for “",
  duplicateUsedAfter: "”.",
  otherField: "another field",
  autoMatched: "Auto-matched",
  manualMatch: "Manual",
  noPhoneNote: "Without a phone number the financial record remains, but it cannot be used for reminders.",
  noHeaders: "No columns have been read from the file yet. Choose the worksheet first, then try again.",

  // Import counts
  countRows: "Rows",
  countValid: "Valid",
  countWarnings: "With warnings",
  countErrors: "With errors",
  countDuplicates: "Duplicates",
  countExcluded: "Excluded",

  // Pager
  pagerShowing: "Showing {from}–{to} of {total}",
  pagerEmpty: "No {label}",
  pagerPreviousAria: "Previous page",
  pagerNextAria: "Next page",
  recordNoun: "records",
  rowNoun: "rows",
  rowsOne: "1 row",
  rowsTwo: "2 rows",
  rowsFew: "{count} rows",
  rowsMany: "{count} rows",
  needsOne: "1 row needs",
  needsTwo: "2 rows need",
  needsFew: "{count} rows need",
  needsMany: "{count} rows need",

  // Bulk exclusion bar
  bulkGroupAria: "Bulk row actions",
  bulkSelectedBefore: "Selected",
  bulkSelectedMiddle: "of {count} on this page",
  clearSelection: "Clear selection",
  excludeSelected: "Exclude selected",
  restoreSelected: "Restore selected",
  excludeInvalidTitle: "Covers every row with errors in this statement",
  excludeInvalid: "Exclude invalid rows",

  // Ambiguous guardian notice
  ambiguityTitle: "The import was not confirmed.",
  ambiguityBodyBefore: "{rows} a guardian decision. Resolve the guardian for every affected row, then confirm again.",
  hide: "Hide",
  rowWithoutName: "Row without a name",
  viewRow: "View row",
  viewRowTitle: "Opens the row when it is on this page, or searches by guardian name",
  resolveGuardian: "Resolve guardian",
  moreRows: "and {count} more rows.",
  ambiguityEmptyHelp: "Open the affected rows in the table and resolve the guardian from the actions column.",

  // Guardian status / matching
  guardianExactLabel: "Exact match",
  guardianExactHint: "There is one clear candidate for this row.",
  guardianSameNameLabel: "Same name",
  guardianSameNameHint: "The name matches more than one record. Check the phone or choose the right record.",
  guardianSharedPhoneLabel: "Shared phone",
  guardianSharedPhoneHint: "The phone is registered to more than one guardian. Choose the right record.",
  guardianAmbiguousLabel: "Ambiguous",
  guardianAmbiguousHint:
    "More than one possible candidate, so automatic linking is unavailable. Resolve the guardian manually.",
  guardianManualLabel: "Manual decision",
  guardianManualHint: "There is no clear candidate. Link an existing guardian or create a new record.",
  matchExact: "Exact match",
  matchName: "Name match",
  matchPhone: "Phone match",

  // Guardian dialog
  modeAuto: "Link automatically",
  modeAutoDescription: "The server picks the matching guardian automatically.",
  modeLink: "Link an existing guardian",
  modeLinkDescription: "Choose one of the candidate records below.",
  modeCreate: "Create a new guardian",
  modeCreateDescription: "Create a new record from this row's data.",
  guardianDialogTitle: "Resolve guardian",
  guardianLabel: "Guardian:",
  currentSelection: "Currently selected:",
  methodLegend: "Resolution method",
  autoUnavailable: "Unavailable: more than one possible candidate.",
  noCandidates: "There are no matching candidates for this row.",
  candidatesLegend: "Candidate records ({count})",
  currentSelectionBadge: "Currently selected",
  saving: "Saving…",
  saveGuardian: "Save guardian decision",

  // Issue list
  issueExcludedSr: " (excluded record — does not block confirmation)",
  issueErrorSr: " (blocking error)",
  issueWarningSr: " (warning)",
  showAllIssues: "Show all notes ({count})",
  genericIssue: "Note from the import run.",
  guardianNeedsDecisionSr: " — the guardian name needs a decision",

  // Issue codes (short labels)
  shortMissing: "Missing",
  shortInvalid: "Invalid",

  // Import error codes
  codeMissingGuardian: "Guardian name is missing",
  codeMissingBalance: "Remaining balance is missing",
  codeNegativeBalance: "Remaining balance is negative",
  codeMissingCurrency: "Currency is missing",
  codeAmbiguousMoney: "Amount is unclear",
  codeDuplicateRow: "Duplicate row",
  genericFailure: "The file could not be read.",
};

const ISSUE_MESSAGES_EN: Record<string, string> = {
  MISSING_GUARDIAN: "Guardian name is missing.",
  MISSING_BALANCE: "Remaining balance is missing.",
  NEGATIVE_BALANCE: "Remaining balance is negative.",
  MISSING_CURRENCY: "The currency is missing or invalid.",
  AMBIGUOUS_MONEY: "The amount is unclear or invalid.",
  DUPLICATE_ROW: "Duplicate row within the file.",
  MISSING_PHONE: "The phone number is missing.",
  INVALID_PHONE: "The phone number is invalid.",
  SCANNED_PDF: "The file looks like a scanned document.",
  DUPLICATE_FILE: "This file was uploaded before.",
  DUPLICATE_REASON_REQUIRED: "A reason is required to override the duplicate file.",
};

const ERROR_CODE_KEYS: Record<
  string,
  | "codeMissingGuardian"
  | "codeMissingBalance"
  | "codeNegativeBalance"
  | "codeMissingCurrency"
  | "codeAmbiguousMoney"
  | "codeDuplicateRow"
> = {
  MISSING_GUARDIAN: "codeMissingGuardian",
  MISSING_BALANCE: "codeMissingBalance",
  NEGATIVE_BALANCE: "codeNegativeBalance",
  MISSING_CURRENCY: "codeMissingCurrency",
  AMBIGUOUS_MONEY: "codeAmbiguousMoney",
  DUPLICATE_ROW: "codeDuplicateRow",
};

const FIELD_KEYS: Record<
  string,
  | "fieldGuardianName"
  | "fieldGuardianPhone"
  | "fieldStudentName"
  | "fieldTotalFee"
  | "fieldAmountPaid"
  | "fieldRemainingBalance"
  | "fieldCurrency"
  | "fieldFeePeriod"
> = {
  guardian_name: "fieldGuardianName",
  guardian_phone: "fieldGuardianPhone",
  student_name: "fieldStudentName",
  total_fee: "fieldTotalFee",
  amount_paid: "fieldAmountPaid",
  remaining_balance: "fieldRemainingBalance",
  currency: "fieldCurrency",
  fee_period: "fieldFeePeriod",
};

const STATUS_KEYS: Record<
  string,
  | "statusUploaded"
  | "statusProcessing"
  | "statusReviewRequired"
  | "statusReadyToConfirm"
  | "statusConfirmed"
  | "statusFailed"
  | "statusCancelled"
> = {
  uploaded: "statusUploaded",
  processing: "statusProcessing",
  review_required: "statusReviewRequired",
  ready_to_confirm: "statusReadyToConfirm",
  confirmed: "statusConfirmed",
  failed: "statusFailed",
  cancelled: "statusCancelled",
};

export function importsCopy(locale: Locale) {
  return locale === "en" ? en : ar;
}

export function useImportsCopy() {
  const { locale } = useI18n();
  return importsCopy(locale);
}

/** Both languages for one key, for `apiErrorMessage` fallbacks. */
export function importsText(key: ImportsCopyKey): { ar: string; en: string } {
  return { ar: ar[key], en: en[key] };
}

/** Publisher key of an import status, or the raw value when unknown. */
export function importStatusKey(status: ImportStatus | string): ImportsCopyKey | null {
  return STATUS_KEYS[status] ?? null;
}

export function importStatusLabel(status: ImportStatus | string, locale: Locale): string {
  const key = STATUS_KEYS[status];
  return key ? importsCopy(locale)[key] : status;
}

export function importStatusOptions(locale: Locale): Array<{ value: string; label: string }> {
  const copy = importsCopy(locale);
  return [
    { value: "", label: copy.statusAll },
    { value: "review_required", label: copy.statusReviewRequired },
    { value: "ready_to_confirm", label: copy.statusReadyToConfirm },
    { value: "uploaded", label: copy.statusUploaded },
    { value: "processing", label: copy.statusProcessing },
    { value: "confirmed", label: copy.statusConfirmed },
    { value: "failed", label: copy.statusFailed },
    { value: "cancelled", label: copy.statusCancelled },
  ];
}

export function importFieldLabel(field: string, locale: Locale): string {
  const key = FIELD_KEYS[field];
  return key ? importsCopy(locale)[key] : field;
}

export function importErrorCodeLabel(code: string, locale: Locale): string {
  const key = ERROR_CODE_KEYS[code];
  return key ? importsCopy(locale)[key] : code;
}

/**
 * Human-readable issue text. Arabic comes from the backend; English uses the
 * known code map and a neutral sentence for codes we do not know yet, so no
 * Arabic ever leaks into the English interface.
 */
export function issueMessage(issue: ImportIssue, locale: Locale): string {
  if (locale !== "en") return issue.message_ar;
  return ISSUE_MESSAGES_EN[issue.code] ?? importsCopy("en").genericIssue;
}

/**
 * Message for an import error summary. English never shows the Arabic text the
 * backend ships; it translates known codes and otherwise returns null so the
 * caller can show its own generic sentence.
 */
export function importErrorText(
  summary: ImportErrorSummary | undefined | null,
  locale: Locale,
): string | null {
  if (!summary) return null;
  if (typeof summary === "string") {
    if (locale !== "en") return summary.trim() || null;
    return /[\u0600-\u06FF]/.test(summary) ? null : summary.trim() || null;
  }
  if (locale !== "en") return summary.message_ar?.trim() || null;
  const codes = Object.keys(summary.by_code ?? {});
  const firstKnown = codes.find((code) => code in ISSUE_MESSAGES_EN);
  if (firstKnown) return ISSUE_MESSAGES_EN[firstKnown];
  if (summary.code && summary.code in ISSUE_MESSAGES_EN) {
    return ISSUE_MESSAGES_EN[summary.code];
  }
  return null;
}

/** "1 row", "3 rows" — English plural rules differ from Arabic. */
export function rowsNoun(locale: Locale, count: number): string {
  const copy = importsCopy(locale);
  if (locale === "en") return count === 1 ? copy.rowsOne : interpolate(copy.rowsFew, { count });
  if (count === 1) return copy.rowsOne;
  if (count === 2) return copy.rowsTwo;
  const rule = new Intl.PluralRules("ar").select(count);
  return interpolate(rule === "few" ? copy.rowsFew : copy.rowsMany, { count });
}

/** "1 row needs …", "3 rows need …" for decision sentences. */
export function rowsNeedResolution(locale: Locale, count: number): string {
  const copy = importsCopy(locale);
  if (locale === "en") return count === 1 ? copy.needsOne : interpolate(copy.needsFew, { count });
  if (count === 1) return copy.needsOne;
  if (count === 2) return copy.needsTwo;
  const rule = new Intl.PluralRules("ar").select(count);
  return interpolate(rule === "few" ? copy.needsFew : copy.needsMany, { count });
}
