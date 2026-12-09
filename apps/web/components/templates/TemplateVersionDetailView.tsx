"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  BookText,
  ChevronLeft,
  Power,
  RefreshCw,
  TriangleAlert,
} from "lucide-react";
import {
  ApiError,
  api,
  apiErrorMessage,
  formatDateTime,
  type TemplateDetail,
} from "@/lib/api";
import { interpolate, useI18n } from "@/lib/i18n";
import { useTemplatesCopy } from "@/lib/copy/templates";
import { useDateLocale, useSession } from "@/lib/session";
import { Protected } from "@/components/Protected";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { StatusPill } from "@/components/StatusPill";
import { NoSendNotice } from "@/components/campaigns/NoSendNotice";
import { TemplateBody } from "@/components/templates/TemplateBody";
import { ActivateVersionDialog } from "@/components/templates/ActivateVersionDialog";
import { hasPermission, usePermissions } from "@/components/campaigns/permissions";

export function TemplateVersionDetailView({ templateId }: { templateId: string }) {
  return (
    <Protected active="/settings">
      <TemplateVersionDetailContent templateId={templateId} />
    </Protected>
  );
}

function TemplateVersionDetailContent({ templateId }: { templateId: string }) {
  const { user, settings } = useSession();
  const { locale } = useI18n();
  const copy = useTemplatesCopy();
  const dateLocale = useDateLocale();
  const permissions = usePermissions();
  const canView = hasPermission(permissions, user.role, "templates.view");
  const canManage = hasPermission(permissions, user.role, "templates.manage");

  const [template, setTemplate] = useState<TemplateDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [forbidden, setForbidden] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);
  const noticeRef = useRef<HTMLDivElement>(null);

  const [activateOpen, setActivateOpen] = useState(false);
  const [activating, setActivating] = useState(false);
  const [activateError, setActivateError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    setNotFound(false);
    setForbidden(false);

    api
      .getTemplate(templateId)
      .then((data) => {
        if (mounted) setTemplate(data);
      })
      .catch((err: unknown) => {
        if (!mounted) return;
        if (err instanceof ApiError && err.status === 404) {
          setNotFound(true);
        } else if (err instanceof ApiError && err.status === 403) {
          setForbidden(true);
        } else {
          setError(apiErrorMessage(err, locale, { ar: copy.loadErrorShort, en: copy.loadErrorShort }));
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
    // Reload only when the template changes; the locale only affects the error
    // text that is written when the request fails.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [templateId, reloadKey]);

  useEffect(() => {
    if (notice) noticeRef.current?.focus();
  }, [notice]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  async function activate() {
    if (!template) return;
    setActivating(true);
    setActivateError(null);
    try {
      const updated = await api.activateTemplate(template.id);
      setTemplate(updated);
      setActivateOpen(false);
      setNotice(interpolate(copy.activated, { version: updated.version }));
    } catch (err) {
      setActivateError(
        apiErrorMessage(err, locale, { ar: copy.activateError, en: copy.activateError }),
      );
    } finally {
      setActivating(false);
    }
  }

  if (!canView || forbidden) {
    return (
      <>
        <div className="fd-card">
          <EmptyState
            icon={BookText}
            title={copy.noViewThisTitle}
            description={copy.noViewThisDescription}
            action={
              <Link href="/settings/templates" className="fd-btn fd-btn-secondary h-11">
                {copy.backToTemplates}
              </Link>
            }
          />
        </div>
      </>
    );
  }

  if (notFound) {
    return (
      <>
        <div className="fd-card">
          <EmptyState
            icon={BookText}
            title={copy.notFoundTitle}
            description={copy.notFoundDescription}
            action={
              <Link href="/settings/templates" className="fd-btn fd-btn-secondary h-11">
                {copy.backToTemplates}
              </Link>
            }
          />
        </div>
      </>
    );
  }

  if (loading && !template) {
    return (
      <>
        <div className="space-y-3" aria-busy="true">
          <div className="fd-skeleton h-9 w-64" />
          <div className="fd-skeleton h-24 w-full" />
          <div className="fd-skeleton h-56 w-full" />
        </div>
      </>
    );
  }

  if (!template) {
    return (
      <>
        <div className="fd-card">
          <EmptyState
            icon={RefreshCw}
            title={copy.loadErrorTitle}
            description={error ?? copy.loadErrorDescription}
            action={
              <button type="button" className="fd-btn fd-btn-secondary h-11" onClick={reload}>
                {copy.retry}
              </button>
            }
          />
        </div>
      </>
    );
  }

  return (
    <>
      <div className="mx-auto max-w-[880px]">
        <nav aria-label={copy.breadcrumb} className="mb-3">
          <ol className="flex flex-wrap items-center gap-1 text-[12px] text-[var(--fd-ink-muted)]">
            <li>
              <Link href="/settings" className="hover:text-[var(--fd-ink)] hover:underline">
                {copy.crumbSettings}
              </Link>
            </li>
            <li aria-hidden>
              <ChevronLeft size={14} className="rtl:rotate-180" />
            </li>
            <li>
              <Link
                href="/settings/templates"
                className="hover:text-[var(--fd-ink)] hover:underline"
              >
                {copy.crumbTemplates}
              </Link>
            </li>
            <li aria-hidden>
              <ChevronLeft size={14} className="rtl:rotate-180" />
            </li>
            <li aria-current="page" className="text-[var(--fd-ink)]">
              {interpolate(copy.versionCrumb, { version: template.version })}
            </li>
          </ol>
        </nav>

        <PageHeader
          title={interpolate(copy.detailTitle, {
            name: template.name,
            version: template.version,
          })}
          subtitle={copy.detailSubtitle}
        />

        {notice && (
          <div
            ref={noticeRef}
            tabIndex={-1}
            role="status"
            className="mb-4 rounded-[var(--fd-radius-control)] bg-[var(--fd-green-soft)] px-4 py-3 text-[12px] text-[var(--fd-green-text)] focus:outline-none"
          >
            {notice}
          </div>
        )}

        <NoSendNotice className="mb-4" />

        <section className="fd-card fd-card-pad mb-4" aria-labelledby="template-meta">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="template-meta" className="text-sm font-semibold text-[var(--fd-ink)]">
              {copy.metaTitle}
            </h2>
            {template.is_active ? (
              <StatusPill tone="green">{copy.active}</StatusPill>
            ) : (
              <StatusPill tone="neutral">{copy.inactive}</StatusPill>
            )}
          </div>
          <dl className="mt-3 grid gap-3 text-[12px] sm:grid-cols-2">
            <div>
              <dt className="text-[var(--fd-ink-subtle)]">{copy.channel}</dt>
              <dd className="mt-0.5">
                <bdi dir="ltr" lang="en">
                  {template.channel.toUpperCase()}
                </bdi>
              </dd>
            </div>
            <div>
              <dt className="text-[var(--fd-ink-subtle)]">{copy.languageLabel}</dt>
              <dd className="mt-0.5">{copy.languageArabic}</dd>
            </div>
            <div>
              <dt className="text-[var(--fd-ink-subtle)]">{copy.createdByLabel}</dt>
              <dd className="mt-0.5">
                <bdi dir="auto">{template.created_by_name ?? "—"}</bdi>
              </dd>
            </div>
            <div>
              <dt className="text-[var(--fd-ink-subtle)]">{copy.createdAtLabel}</dt>
              <dd className="mt-0.5 tabular-nums">
                <bdi dir="ltr">
                  {formatDateTime(template.created_at, {
                    locale: dateLocale,
                    timeZone: settings?.timezone,
                  })}
                </bdi>
              </dd>
            </div>
          </dl>
        </section>

        <section className="fd-card fd-card-pad mb-4" aria-labelledby="template-body-title">
          <h2 id="template-body-title" className="text-sm font-semibold text-[var(--fd-ink)]">
            {copy.bodyTitle}
          </h2>
          <p className="mt-1 text-[11px] text-[var(--fd-ink-subtle)]">{copy.bodySubtitle}</p>
          <div className="mt-2">
            <TemplateBody body={template.template_body} />
          </div>
        </section>

        {template.unknown_variables.length > 0 && (
          <section
            className="mb-4 rounded-[var(--fd-radius-card)] bg-[var(--fd-amber-soft)] p-4"
            aria-labelledby="template-unknown-title"
          >
            <h2
              id="template-unknown-title"
              className="flex items-center gap-2 text-[13px] font-semibold text-[var(--fd-amber-text)]"
            >
              <TriangleAlert size={16} aria-hidden />
              {copy.unknownTitle}
            </h2>
            <p className="mt-1 text-[12px] text-[var(--fd-amber-text)]">
              {copy.unknownBody}{" "}
              {template.unknown_variables.map((variable, index) => (
                <span key={variable}>
                  {index > 0 ? copy.listSeparator : ""}
                  <bdi dir="ltr" lang="en">{`{{${variable}}}`}</bdi>
                </span>
              ))}
            </p>
          </section>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link href="/settings/templates" className="fd-btn fd-btn-secondary h-11">
            {copy.backToTemplates}
          </Link>
          {canManage && (
            <div className="flex flex-wrap items-center gap-2">
              {!template.is_active && (
                <button
                  type="button"
                  className="fd-btn fd-btn-secondary h-11"
                  onClick={() => {
                    setActivateError(null);
                    setActivateOpen(true);
                  }}
                >
                  <Power size={15} aria-hidden />
                  {copy.activateThis}
                </button>
              )}
              <Link
                href={`/settings/templates/new?from=${template.id}`}
                className="fd-btn fd-btn-primary h-11"
              >
                {copy.newVersionFromThis}
              </Link>
            </div>
          )}
        </div>
      </div>

      <ActivateVersionDialog
        template={activateOpen ? template : null}
        busy={activating}
        error={activateError}
        onClose={() => {
          if (activating) return;
          setActivateOpen(false);
          setActivateError(null);
        }}
        onConfirm={activate}
      />
    </>
  );
}
