"use client";

import { useI18n, type Locale } from "@/lib/i18n";

/**
 * Sign-in, password-change, and shared auth/dialog copy.
 *
 * `ar` is the source text; `en` is type-checked against its keys so a new
 * string cannot ship in only one language.
 */
const ar = {
  sessionExpired: "انتهت الجلسة. يرجى تسجيل الدخول مجددًا.",
  loginFailed: "تعذر تسجيل الدخول. حاول مرة أخرى.",
  welcomeBack: "مرحبًا بعودتك",
  signIn: "تسجيل الدخول",
  signInSubtitle: "استخدم الحساب الذي وفره مدير النظام.",
  username: "اسم المستخدم",
  password: "كلمة المرور",
  signingIn: "جارٍ تسجيل الدخول...",
  firstLoginNotice:
    "سيُطلب منك تغيير كلمة المرور المؤقتة عند أول دخول. لا تشارك بيانات الدخول مع أي شخص.",
  brandTagline: "إدارة الأقساط",
  heroLine1: "أقساط واضحة،",
  heroLine2: "وتذكيرات منظمة.",
  heroBody:
    "مساحة عمل هادئة لإدارة كشوف الأقساط، مراجعة المستحقات، واعتماد تذكيرات الدفع قبل إرسالها.",
  secureFooter: "دخول آمن للموظفين المعتمدين فقط.",

  // Change-password page
  changePasswordTitle: "تغيير كلمة المرور",
  changePasswordMustChange: "يجب تغيير كلمة المرور المؤقتة قبل استخدام النظام.",
  changePasswordOptional: "يمكنك تحديث كلمة المرور من هنا.",
  accountLabel: "الحساب",
  currentPassword: "كلمة المرور الحالية",
  newPassword: "كلمة المرور الجديدة",
  confirmPassword: "تأكيد كلمة المرور",
  newPasswordHint: "12 حرفًا على الأقل.",
  showPassword: "إظهار كلمة المرور",
  hidePassword: "إخفاء كلمة المرور",
  saving: "جارٍ الحفظ...",
  savePassword: "حفظ كلمة المرور",
  passwordTooShort: "كلمة المرور الجديدة يجب أن تكون 12 حرفًا على الأقل.",
  passwordsDoNotMatch: "كلمتا المرور غير متطابقتين.",
  changePasswordFailed: "تعذر تغيير كلمة المرور.",
  signOut: "تسجيل الخروج",

  // Shared / protected shell
  pageLoadFailed: "تعذر تحميل الصفحة",
  sessionLoadFailed: "تعذر تحميل بيانات الجلسة.",
  unauthorizedTitle: "غير مصرح",
  unauthorizedSubtitle: "هذه الصفحة مخصصة لمدير النظام.",
  forbiddenTitle: "لا تملك صلاحية الوصول",
  forbiddenDescription:
    "يمكنك العودة إلى الرئيسية أو التواصل مع مدير النظام إذا كنت تعتقد أن هذا خطأ.",
  backHome: "العودة إلى الرئيسية",
  retry: "إعادة المحاولة",

  // Shared dialogs
  closeDialog: "إغلاق النافذة",
  cancel: "إلغاء",
  working: "جارٍ التنفيذ...",
  comingSoon: "قيد التنفيذ",
};

const en: Record<keyof typeof ar, string> = {
  sessionExpired: "Your session has expired. Please sign in again.",
  loginFailed: "Could not sign in. Try again.",
  welcomeBack: "Welcome back",
  signIn: "Sign in",
  signInSubtitle: "Use the account provided by your administrator.",
  username: "Username",
  password: "Password",
  signingIn: "Signing in…",
  firstLoginNotice:
    "You will be asked to change a temporary password at first sign-in. Do not share your credentials with anyone.",
  brandTagline: "Fee management",
  heroLine1: "Clear fees,",
  heroLine2: "organized reminders.",
  heroBody:
    "A calm workspace for fee statements, outstanding balances, and payment reminders that are approved before they are sent.",
  secureFooter: "Secure access for approved staff only.",

  // Change-password page
  changePasswordTitle: "Change password",
  changePasswordMustChange: "You must change your temporary password before using the system.",
  changePasswordOptional: "You can update your password here.",
  accountLabel: "Account",
  currentPassword: "Current password",
  newPassword: "New password",
  confirmPassword: "Confirm password",
  newPasswordHint: "At least 12 characters.",
  showPassword: "Show password",
  hidePassword: "Hide password",
  saving: "Saving…",
  savePassword: "Save password",
  passwordTooShort: "The new password must be at least 12 characters.",
  passwordsDoNotMatch: "The passwords do not match.",
  changePasswordFailed: "Could not change the password.",
  signOut: "Log out",

  // Shared / protected shell
  pageLoadFailed: "Could not load the page",
  sessionLoadFailed: "Could not load session data.",
  unauthorizedTitle: "Not authorized",
  unauthorizedSubtitle: "This page is for the system administrator.",
  forbiddenTitle: "You do not have access",
  forbiddenDescription:
    "You can return to the home page or contact your administrator if you think this is a mistake.",
  backHome: "Back to home",
  retry: "Try again",

  // Shared dialogs
  closeDialog: "Close dialog",
  cancel: "Cancel",
  working: "Working…",
  comingSoon: "Coming soon",
};

export function authCopy(locale: Locale) {
  return locale === "en" ? en : ar;
}

export function useAuthCopy() {
  const { locale } = useI18n();
  return authCopy(locale);
}
