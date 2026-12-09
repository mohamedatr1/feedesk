"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, LockKeyhole, UserRound } from "lucide-react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { api, apiErrorMessage } from "@/lib/api";
import { authCopy } from "@/lib/copy/auth";
import { useI18n } from "@/lib/i18n";
import { clearSession, primeSession } from "@/lib/session";

type ErrorText = { ar: string; en: string };

export default function LoginPage() {
  const router = useRouter();
  const { locale } = useI18n();
  const copy = authCopy(locale);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<ErrorText | null>(null);
  const [expired, setExpired] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("reason") === "expired") {
      setExpired(true);
    }
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const me = await api.login(username.trim(), password);
      clearSession();
      primeSession(me);
      router.replace(me.user.must_change_password ? "/change-password" : "/");
    } catch (err) {
      setError({
        ar: apiErrorMessage(err, "ar", {
          ar: authCopy("ar").loginFailed,
          en: authCopy("en").loginFailed,
        }),
        en: apiErrorMessage(err, "en", {
          ar: authCopy("ar").loginFailed,
          en: authCopy("en").loginFailed,
        }),
      });
    } finally {
      setLoading(false);
    }
  }

  const errorText = error ? error[locale] : expired ? copy.sessionExpired : null;

  return (
    <main className="relative min-h-screen bg-[var(--fd-bg)] p-4 md:p-8">
      <div className="absolute end-4 top-4 z-10">
        <LanguageSwitcher />
      </div>
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-6xl overflow-hidden rounded-[22px] border border-[var(--fd-line)] bg-[var(--fd-surface)] shadow-[var(--fd-shadow-pop)] lg:grid-cols-[0.95fr_1.05fr]">
        {/* The form comes first so it sits at the reading start in both directions. */}
        <section className="flex items-center justify-center p-6 md:p-12">
          <div className="w-full max-w-sm">
            <div className="mb-6 flex items-center gap-2.5 lg:hidden">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--fd-brand-soft)] text-[var(--fd-brand)]">
                <BookOpen size={22} strokeWidth={1.8} aria-hidden />
              </span>
              <span className="font-serif text-lg font-bold tracking-tight text-[var(--fd-brand)]">
                FeeDesk
              </span>
            </div>

            <p className="text-xs font-medium text-[var(--fd-ink-subtle)]">{copy.welcomeBack}</p>
            <h1 className="mt-1 text-2xl font-bold text-[var(--fd-ink)]">{copy.signIn}</h1>
            <p className="mt-2 text-[13px] leading-6 text-[var(--fd-ink-muted)]">
              {copy.signInSubtitle}
            </p>

            <form onSubmit={onSubmit} className="mt-8 space-y-4">
              <div>
                <label htmlFor="username" className="fd-label">
                  {copy.username}
                </label>
                <div className="relative">
                  <UserRound
                    size={16}
                    className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-[var(--fd-ink-subtle)]"
                    aria-hidden
                  />
                  <input
                    id="username"
                    name="username"
                    className="fd-input pe-9 text-left"
                    dir="ltr"
                    autoComplete="username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="fd-label">
                  {copy.password}
                </label>
                <div className="relative">
                  <LockKeyhole
                    size={16}
                    className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-[var(--fd-ink-subtle)]"
                    aria-hidden
                  />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    className="fd-input pe-9 text-left"
                    dir="ltr"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              {errorText && (
                <p
                  role="alert"
                  className="rounded-[var(--fd-radius-control)] bg-[var(--fd-red-soft)] px-3 py-2 text-[12px] text-[var(--fd-red-text)]"
                >
                  {errorText}
                </p>
              )}

              <button type="submit" className="fd-btn fd-btn-primary w-full" disabled={loading}>
                {loading ? copy.signingIn : copy.signIn}
              </button>
            </form>

            <p className="mt-6 rounded-[var(--fd-radius-control)] bg-[var(--fd-surface-alt)] px-3 py-2 text-[11px] leading-5 text-[var(--fd-ink-muted)]">
              {copy.firstLoginNotice}
            </p>
          </div>
        </section>

        {/* Brand panel is desktop-only; phones get the compact logo above the form. */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-[var(--fd-brand)] p-8 text-white lg:flex lg:p-12">
          <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-white/5" aria-hidden />
          <div className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-white/5" aria-hidden />

          <div className="relative">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <BookOpen size={24} strokeWidth={1.7} aria-hidden />
              </span>
              <div>
                <p className="font-serif text-2xl font-bold tracking-tight">FeeDesk</p>
                <p className="text-[11px] text-white/65">{copy.brandTagline}</p>
              </div>
            </div>

            <p className="mt-14 max-w-md text-[32px] font-bold leading-[1.35]">
              {copy.heroLine1}
              <br />
              {copy.heroLine2}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/75">{copy.heroBody}</p>
          </div>

          <p className="relative text-[11px] text-white/70">{copy.secureFooter}</p>
        </section>
      </div>
    </main>
  );
}
