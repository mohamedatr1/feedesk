"use client";

import { useI18n, type Locale } from "@/lib/i18n";

/**
 * Message-template copy: list, editor, versions, and the variable palette.
 *
 * `ar` is the source text; `en` is type-checked against its keys so a new
 * string cannot ship in only one language. The template body itself is stored
 * message content, not interface chrome, so it keeps its own language and
 * direction.
 */
const ar = {
  // Shared
  retry: "إعادة المحاولة",
  cancel: "إلغاء",
  backToTemplates: "العودة إلى القوالب",
  listSeparator: "، ",
  notAvailable: "—",
  active: "نشط",
  inactive: "غير نشط",
  versionLabel: "الإصدار {version}",
  actions: "الإجراءات",

  // List view
  title: "قوالب الرسائل",
  subtitle: "نصوص رسائل التذكير وإصداراتها. كل حفظ ينشئ إصدارًا جديدًا.",
  newTemplate: "قالب جديد",
  readOnly: "العرض فقط — إدارة القوالب متاحة لمدير النظام.",
  noViewTitle: "لا تملك صلاحية عرض القوالب",
  noViewDescription: "عرض القوالب متاح للموظفين الإداريين. تواصل مع مدير النظام.",
  noViewPermission: "لا تملك صلاحية عرض القوالب.",
  backToSettings: "العودة إلى الإعدادات",
  loadError: "تعذر تحميل القوالب.",
  loadErrorTitle: "تعذر تحميل القوالب",
  savedVersion: "حُفظ الإصدار {version} وأصبح نشطًا.",
  activated: "فُعِّل الإصدار {version}.",
  activateError: "تعذر تفعيل الإصدار. أعد المحاولة.",
  unknownWarning: "إصدارات بها متغيرات غير معروفة لا يمكن استخدامها في حملة معتمدة.",
  unknownOne: "إصدار واحد يحتاج مراجعة.",
  unknownMany: "{count} إصدارات تحتاج مراجعة.",
  emptyTitle: "لا توجد قوالب بعد",
  emptyDescriptionAdmin: "أنشئ قالب رسالة ليستخدمه إعداد الحملات.",
  emptyDescriptionStaff: "لم يُنشئ مدير النظام أي قالب رسائل بعد.",
  showingCount: "تُعرض {shown} من {total} قالبًا.",

  // Version list
  activeVersion: "النشط: الإصدار {version}",
  noActiveVersion: "لا يوجد إصدار نشط",
  newVersion: "إصدار جديد",
  caption:
    "إصدارات القالب {name}، الأحدث أولًا، مع حالة التفعيل والمتغيرات غير المعروفة.",
  colVersion: "الإصدار",
  colStatus: "الحالة",
  colUnknownVariables: "متغيرات غير معروفة",
  colCreatedBy: "أنشأه",
  colCreatedAt: "تاريخ الإنشاء",
  view: "عرض",
  activate: "تفعيل",
  viewAria: "عرض القالب {name} الإصدار {version}",
  activateAria: "تفعيل القالب {name} الإصدار {version}",

  // Activate dialog
  activateTitle: "تفعيل الإصدار {version}",
  activateTitleNoVersion: "تفعيل الإصدار",
  activateDescription:
    "ستستخدم الحملات الجديدة هذا الإصدار من «{name}». الحملات المعتمدة لا تتغير.",
  activateUnknownWarning:
    "هذا الإصدار يحتوي متغيرات غير معروفة، ولن تُعتمد الحملات التي تستخدمه.",
  activating: "جارٍ التفعيل…",

  // Editor
  nameLabel: "اسم القالب",
  nameLockedHint: "الاسم مثبّت لإنشاء إصدار من نفس القالب.",
  nameHint: "يُنشئ الحفظ إصدارًا جديدًا من نفس الاسم.",
  nameRequired: "أدخل اسم القالب.",
  bodyLabel: "نص الرسالة",
  bodyHint: "نص عادي فقط. لا تُستخدم وسوم HTML. عدد الأحرف: ",
  bodyRequired: "أدخل نص الرسالة.",
  saveAsNewVersion: "حفظ كإصدار جديد",
  saving: "جارٍ الحفظ…",
  variableInserted: "أُضيف المتغير {token}.",
  checksTitle: "جاهزية القالب",
  nameReady: "الاسم جاهز",
  nameMissing: "أدخل اسم القالب",
  bodyReady: "النص جاهز",
  bodyMissing: "أدخل نص الرسالة",
  variablesKnown: "كل المتغيرات معروفة",
  variablesUnknown: "متغيرات غير معروفة: ",
  nextVersionNote: "سيُنشأ الإصدار {version} ويصبح النشط.",
  unknownSaveNote: "يمكن الحفظ، لكن الحملات التي تستخدم هذا القالب لن تُعتمد.",
  previewTitle: "معاينة النص",
  previewSubtitle: "هكذا يظهر النص قبل استبدال المتغيرات.",
  previewAria: "معاينة نص القالب",
  bodyAria: "نص القالب",
  noBody: "لا يوجد نص.",

  // Variable palette
  variablesLoadError: "تعذر تحميل المتغيرات. يمكنك كتابة النص دون إدراج.",
  variablesLoadErrorShort: "تعذر تحميل المتغيرات.",
  allowedVariables: "المتغيرات المسموحة",
  insertVariableAria: "إدراج متغير {label}",
  fallbackPrefix: "البديل: {value}",
  requiredVariable: "مطلوب",
  varGuardianName: "اسم ولي الأمر",
  varSchoolName: "اسم المدرسة",
  varStudentName: "اسم الطالب",
  varStudentList: "أسماء الطلاب",
  varAmount: "المبلغ المتبقي",
  varCurrency: "العملة",
  varFeePeriod: "الفصل الدراسي",
  varSchoolContact: "بيانات التواصل مع المدرسة",

  // Editor view
  breadcrumb: "مسار التصفح",
  crumbSettings: "الإعدادات",
  crumbTemplates: "قوالب الرسائل",
  crumbNewVersion: "إصدار جديد",
  crumbNewTemplate: "قالب جديد",
  newVersionFrom: "إصدار جديد من «{name}»",
  editorSubtitle:
    "اكتب نص الرسالة وأدرج المتغيرات. الحفظ ينشئ إصدارًا جديدًا ويجعله نشطًا.",
  sourceLabel: "المصدر:",
  sourceVersion: "· الإصدار {version}",
  sourceNotFound: "لم نجد القالب المصدر. اختر قالبًا من القائمة.",
  loadErrorShort: "تعذر تحميل القالب.",
  saveError: "تعذر حفظ القالب. أعد المحاولة.",
  noManagePermission: "لا تملك صلاحية إدارة القوالب.",
  manageAdminOnlyTitle: "إدارة القوالب متاحة لمدير النظام.",
  manageAdminOnlyDescription: "يمكنك عرض القوالب وإصداراتها من قائمة القوالب.",
  viewOnly: "العرض فقط",

  // Version detail view
  detailTitle: "{name} · الإصدار {version}",
  detailSubtitle: "عرض إصدار قالب رسالة. الحفظ ينشئ إصدارًا جديدًا.",
  versionCrumb: "الإصدار {version}",
  metaTitle: "بيانات الإصدار",
  channel: "القناة",
  languageLabel: "اللغة",
  languageArabic: "العربية",
  createdByLabel: "أنشأه",
  createdAtLabel: "تاريخ الإنشاء",
  bodyTitle: "نص الرسالة",
  bodySubtitle: "نص عادي كما حُفظ. تُستبدل المتغيرات عند إنشاء الحملة.",
  unknownTitle: "متغيرات غير معروفة",
  unknownBody: "أزل هذه المتغيرات من النص قبل الاعتماد. ",
  noViewThisTitle: "لا تملك صلاحية عرض هذا القالب",
  noViewThisDescription: "عرض القوالب متاح للموظفين الإداريين. تواصل مع مدير النظام.",
  notFoundTitle: "لم نجد هذا الإصدار",
  notFoundDescription: "قد يكون الرابط قديمًا أو أن الإصدار غير متاح.",
  loadErrorDescription: "تعذر تحميل تفاصيل القالب. أعد المحاولة.",
  activateThis: "تفعيل هذا الإصدار",
  newVersionFromThis: "إصدار جديد من هذا النص",
};

export type TemplatesCopy = typeof ar;

const en: Record<keyof typeof ar, string> = {
  retry: "Try again",
  cancel: "Cancel",
  backToTemplates: "Back to templates",
  listSeparator: ", ",
  notAvailable: "—",
  active: "Active",
  inactive: "Inactive",
  versionLabel: "Version {version}",
  actions: "Actions",

  title: "Message templates",
  subtitle: "Reminder message text and its versions. Every save creates a new version.",
  newTemplate: "New template",
  readOnly: "Read only — template management is limited to the system administrator.",
  noViewTitle: "You do not have permission to view templates",
  noViewDescription:
    "Viewing templates is available to administrative staff. Contact your system administrator.",
  noViewPermission: "You do not have permission to view templates.",
  backToSettings: "Back to settings",
  loadError: "Could not load the templates.",
  loadErrorTitle: "Could not load the templates",
  savedVersion: "Version {version} was saved and is now active.",
  activated: "Version {version} was activated.",
  activateError: "Could not activate the version. Try again.",
  unknownWarning:
    "Versions with unknown variables cannot be used in an approved campaign.",
  unknownOne: "One version needs review.",
  unknownMany: "{count} versions need review.",
  emptyTitle: "No templates yet",
  emptyDescriptionAdmin: "Create a message template for campaign setup to use.",
  emptyDescriptionStaff: "The system administrator has not created any message templates yet.",
  showingCount: "Showing {shown} of {total} templates.",

  activeVersion: "Active: version {version}",
  noActiveVersion: "No active version",
  newVersion: "New version",
  caption:
    "Versions of the {name} template, newest first, with activation status and unknown variables.",
  colVersion: "Version",
  colStatus: "Status",
  colUnknownVariables: "Unknown variables",
  colCreatedBy: "Created by",
  colCreatedAt: "Created",
  view: "View",
  activate: "Activate",
  viewAria: "View the {name} template, version {version}",
  activateAria: "Activate the {name} template, version {version}",

  activateTitle: "Activate version {version}",
  activateTitleNoVersion: "Activate version",
  activateDescription:
    "New campaigns will use this version of “{name}”. Approved campaigns do not change.",
  activateUnknownWarning:
    "This version contains unknown variables, and campaigns that use it will not be approved.",
  activating: "Activating…",

  nameLabel: "Template name",
  nameLockedHint: "The name is fixed when creating a version of the same template.",
  nameHint: "Saving creates a new version under the same name.",
  nameRequired: "Enter the template name.",
  bodyLabel: "Message text",
  bodyHint: "Plain text only. HTML tags are not used. Character count: ",
  bodyRequired: "Enter the message text.",
  saveAsNewVersion: "Save as new version",
  saving: "Saving…",
  variableInserted: "The {token} variable was inserted.",
  checksTitle: "Template readiness",
  nameReady: "Name ready",
  nameMissing: "Enter the template name",
  bodyReady: "Text ready",
  bodyMissing: "Enter the message text",
  variablesKnown: "All variables are known",
  variablesUnknown: "Unknown variables: ",
  nextVersionNote: "Version {version} will be created and become active.",
  unknownSaveNote:
    "Saving is allowed, but campaigns that use this template will not be approved.",
  previewTitle: "Text preview",
  previewSubtitle: "This is how the text appears before variables are replaced.",
  previewAria: "Template text preview",
  bodyAria: "Template text",
  noBody: "No text.",

  variablesLoadError:
    "Could not load the variables. You can still type the text without inserting them.",
  variablesLoadErrorShort: "Could not load the variables.",
  allowedVariables: "Allowed variables",
  insertVariableAria: "Insert the {label} variable",
  fallbackPrefix: "Fallback: {value}",
  requiredVariable: "Required",
  varGuardianName: "Guardian name",
  varSchoolName: "School name",
  varStudentName: "Student name",
  varStudentList: "Student names",
  varAmount: "Remaining amount",
  varCurrency: "Currency",
  varFeePeriod: "Term",
  varSchoolContact: "School contact details",

  breadcrumb: "Breadcrumb",
  crumbSettings: "Settings",
  crumbTemplates: "Message templates",
  crumbNewVersion: "New version",
  crumbNewTemplate: "New template",
  newVersionFrom: "New version of “{name}”",
  editorSubtitle:
    "Write the message text and insert variables. Saving creates a new version and makes it active.",
  sourceLabel: "Source:",
  sourceVersion: "· Version {version}",
  sourceNotFound: "We could not find the source template. Pick one from the list.",
  loadErrorShort: "Could not load the template.",
  saveError: "Could not save the template. Try again.",
  noManagePermission: "You do not have permission to manage templates.",
  manageAdminOnlyTitle: "Template management is limited to the system administrator.",
  manageAdminOnlyDescription: "You can view templates and their versions from the template list.",
  viewOnly: "View only",

  detailTitle: "{name} · Version {version}",
  detailSubtitle: "View a message template version. Saving creates a new version.",
  versionCrumb: "Version {version}",
  metaTitle: "Version details",
  channel: "Channel",
  languageLabel: "Language",
  languageArabic: "Arabic",
  createdByLabel: "Created by",
  createdAtLabel: "Created",
  bodyTitle: "Message text",
  bodySubtitle: "Plain text as saved. Variables are replaced when the campaign is created.",
  unknownTitle: "Unknown variables",
  unknownBody: "Remove these variables from the text before approval. ",
  noViewThisTitle: "You do not have permission to view this template",
  noViewThisDescription:
    "Viewing templates is available to administrative staff. Contact your system administrator.",
  notFoundTitle: "We could not find this version",
  notFoundDescription: "The link may be out of date, or the version is unavailable.",
  loadErrorDescription: "Could not load the template details. Try again.",
  activateThis: "Activate this version",
  newVersionFromThis: "New version from this text",
};

export function templatesCopy(locale: Locale): TemplatesCopy {
  return locale === "en" ? en : ar;
}

export function useTemplatesCopy(): TemplatesCopy {
  const { locale } = useI18n();
  return templatesCopy(locale);
}

/** Known template variable names mapped to their copy keys. */
const VARIABLE_KEYS: Record<string, keyof TemplatesCopy> = {
  guardian_name: "varGuardianName",
  school_name: "varSchoolName",
  student_name: "varStudentName",
  student_list: "varStudentList",
  amount: "varAmount",
  currency: "varCurrency",
  fee_period: "varFeePeriod",
  school_contact: "varSchoolContact",
};

/**
 * Human label for a template variable. Known names come from the copy module;
 * unknown names render their raw token instead of the server's Arabic label.
 */
export function templateVariableLabel(
  variable: { name: string; label?: string | null },
  locale: Locale,
): string {
  const key = VARIABLE_KEYS[variable.name];
  if (key) return templatesCopy(locale)[key];
  if (locale === "ar" && variable.label) return variable.label;
  return variable.name;
}
