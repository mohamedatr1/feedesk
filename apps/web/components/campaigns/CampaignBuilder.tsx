"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Check, ChevronLeft, Minus, Plus, TriangleAlert } from "lucide-react";
import {
  ApiError,
  apiErrorMessage,
  api,
  type ImportBatchSummary,
  type TemplateDetail,
  type TemplateSummary,
} from "@/lib/api";
import { interpolate, useI18n } from "@/lib/i18n";
import { useDateLocale, useSession } from "@/lib/session";
import { campaignsCopy, listSeparator, useCampaignsCopy } from "@/lib/copy/campaigns";
import { Protected } from "@/components/Protected";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { NoSendNotice } from "@/components/campaigns/NoSendNotice";
import { ConfirmedImportPicker } from "@/components/campaigns/ConfirmedImportPicker";
import { TemplateBody } from "@/components/templates/TemplateBody";
import { hasPermission, usePermissions } from "@/components/campaigns/permissions";

const IMPORT_LIMIT = 8;
const NAME_MAX = 120;

export function CampaignBuilder() {
  return (
    <Protected active="/campaigns">
      <CampaignBuilderContent />
    </Protected>
  );
}

function CampaignBuilderContent() {
  const router = useRouter();
  const { user, settings } = useSession();
  const dateLocale = useDateLocale();
  const { locale } = useI18n();
  const copy = useCampaignsCopy();
  const permissions = usePermissions();
  const canCreate = hasPermission(permissions, user.role, "campaigns.create");
  const isAdmin = user.role === "admin";
  const separator = listSeparator(locale);

  const [imports, setImports] = useState<ImportBatchSummary[]>([]);
  const [importsTotal, setImportsTotal] = useState<number | null>(null);
  const [importsLoading, setImportsLoading] = useState(true);
  const [importsError, setImportsError] = useState<string | null>(null);
  const [importsKey, setImportsKey] = useState(0);
  const [selectedImportId, setSelectedImportId] = useState("");

  const [templates, setTemplates] = useState<TemplateSummary[]>([]);
  const [templatesLoading, setTemplatesLoading] = useState(true);
  const [templatesError, setTemplatesError] = useState<string | null>(null);
  const [selectedTemplateId, setSelectedTemplateId] = useState("");
  const [templateDetail, setTemplateDetail] = useState<TemplateDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const [name, setName] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorIsImport, setErrorIsImport] = useState(false);

  useEffect(() => {
    let mounted = true;
    setImportsLoading(true);
    setImportsError(null);

    Promise.all([
      api.listImports({ status: "confirmed", page_size: IMPORT_LIMIT }),
      api
        .listImports({ status: "confirmed", page_size: 1 })
        .catch(() => null),
    ])
      .then(([list, probe]) => {
        if (!mounted) return;
        setImports(list.items ?? []);
        setImportsTotal(probe?.total ?? list.total ?? null);
        setSelectedImportId((current) => current || list.items?.[0]?.id || "");
      })
      .catch((err: unknown) => {
        if (!mounted) return;
        setImports([]);
        setImportsTotal(null);
        setImportsError(
          apiErrorMessage(err, locale, {
            ar: campaignsCopy("ar").builderErrImportsLoad,
            en: campaignsCopy("en").builderErrImportsLoad,
          }),
        );
      })
      .finally(() => {
        if (mounted) setImportsLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [importsKey, locale]);

  useEffect(() => {
    let mounted = true;
    setTemplatesLoading(true);
    setTemplatesError(null);

    Promise.all([
      api.listTemplates({ active_only: true, page_size: 100 }),
      api.getActiveTemplate().catch(() => null),
    ])
      .then(([list, active]) => {
        if (!mounted) return;
        setTemplates(list.items ?? []);
        const preferred =
          active?.id ?? list.items?.find((template) => template.is_active)?.id ?? "";
        setSelectedTemplateId(preferred);
        if (active) {
          setTemplateDetail(active);
        }
      })
      .catch((err: unknown) => {
        if (!mounted) return;
        setTemplates([]);
        setTemplatesError(
          apiErrorMessage(err, locale, {
            ar: campaignsCopy("ar").builderErrTemplatesLoad,
            en: campaignsCopy("en").builderErrTemplatesLoad,
          }),
        );
      })
      .finally(() => {
        if (mounted) setTemplatesLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [locale]);

  useEffect(() => {
    if (!selectedTemplateId) {
      setTemplateDetail(null);
      return;
    }
    const listed = templates.find((template) => template.id === selectedTemplateId);
    if (listed && templateDetail?.id === selectedTemplateId) return;

    let mounted = true;
    setDetailLoading(true);
    api
      .getTemplate(selectedTemplateId)
      .then((detail) => {
        if (mounted) setTemplateDetail(detail);
      })
      .catch(() => {
        if (mounted) setTemplateDetail(null);
      })
      .finally(() => {
        if (mounted) setDetailLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [selectedTemplateId, templates, templateDetail?.id]);

  const selectedTemplate =
    templates.find((template) => template.id === selectedTemplateId) ?? null;
  const unknownVariables = templateDetail?.unknown_variables ?? [];
  const trimmedName = name.trim();
  const hasImport = selectedImportId !== "";
  const hasTemplate = selectedTemplateId !== "";
  const ready = hasImport && trimmedName !== "" && hasTemplate;

  const disabledReason = useMemo(() => {
    if (importsLoading) return copy.builderLoadingImports;
    if (templatesLoading) return copy.builderLoadingTemplates;
    if (imports.length === 0) return copy.builderChooseImport;
    if (!hasImport) return copy.builderChooseImport;
    if (!trimmedName) return copy.builderEnterName;
    if (!hasTemplate) return copy.builderNoTemplate;
    return null;
  }, [
    importsLoading,
    templatesLoading,
    imports.length,
    hasImport,
    trimmedName,
    hasTemplate,
    copy,
  ]);

  function createErrorMessage(err: unknown): { text: string; importRelated: boolean } {
    if (!(err instanceof ApiError)) {
      return { text: copy.builderErrNetwork, importRelated: false };
    }
    switch (err.code) {
      case "IMPORT_NOT_CONFIRMED":
        return { text: copy.builderErrImportNotConfirmed, importRelated: true };
      case "NO_ACTIVE_TEMPLATE":
        return { text: copy.builderErrNoActiveTemplate, importRelated: false };
      case "TEMPLATE_NOT_FOUND":
        return { text: copy.builderErrTemplateNotFound, importRelated: false };
      default:
        break;
    }
    if (err.status === 403) {
      return { text: copy.builderErrForbidden, importRelated: false };
    }
    if (err.status === 0) {
      return { text: copy.builderErrNetwork, importRelated: false };
    }
    return {
      text: apiErrorMessage(err, locale, {
        ar: campaignsCopy("ar").builderErrCreate,
        en: campaignsCopy("en").builderErrCreate,
      }),
      importRelated: false,
    };
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setErrorIsImport(false);
    if (!trimmedName) {
      setNameError(copy.builderEnterName);
      return;
    }
    setNameError(null);
    if (!hasImport || !hasTemplate) {
      setError(copy.builderErrComplete);
      setErrorIsImport(false);
      return;
    }

    setSaving(true);
    try {
      const created = await api.createCampaign({
        name: trimmedName,
        source_import_id: selectedImportId,
        template_id: selectedTemplateId,
      });
      router.push(`/campaigns/${created.id}?created=1`);
    } catch (err) {
      const message = createErrorMessage(err);
      setError(message.text);
      setErrorIsImport(message.importRelated);
      setSaving(false);
    }
  }

  if (!canCreate) {
    return (
      <div className="fd-card">
        <EmptyState
          icon={Plus}
          title={copy.builderForbiddenTitle}
          description={copy.builderForbiddenDescription}
          action={
            <Link href="/campaigns" className="fd-btn fd-btn-secondary h-11">
              {copy.backToCampaigns}
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <>
      <nav aria-label={copy.breadcrumbAria} className="mb-3">
        <ol className="flex flex-wrap items-center gap-1 text-[12px] text-[var(--fd-ink-muted)]">
          <li>
            <Link href="/campaigns" className="hover:text-[var(--fd-ink)] hover:underline">
              {copy.listTitle}
            </Link>
          </li>
          <li aria-hidden>
            <ChevronLeft size={14} className="rtl:rotate-180" />
          </li>
          <li aria-current="page" className="text-[var(--fd-ink)]">
            {copy.builderTitle}
          </li>
        </ol>
      </nav>

      <PageHeader title={copy.builderTitle} subtitle={copy.builderSubtitle} />
      <NoSendNotice className="mb-5" />

      <form onSubmit={submit} className="mx-auto max-w-[880px]" aria-busy={saving}>
        <section className="fd-card fd-card-pad mb-4" aria-labelledby="builder-import">
          <h2
            id="builder-import"
            className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--fd-ink)]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--fd-brand-soft)] text-[12px] text-[var(--fd-brand)]">
              1
            </span>
            {copy.builderStepImport}
          </h2>
          <ConfirmedImportPicker
            imports={imports}
            total={importsTotal}
            loading={importsLoading}
            error={importsError}
            selectedId={selectedImportId}
            onSelect={setSelectedImportId}
            onRetry={() => setImportsKey((key) => key + 1)}
            locale={dateLocale}
            timeZone={settings?.timezone}
          />
        </section>

        <section className="fd-card fd-card-pad mb-4" aria-labelledby="builder-name">
          <h2
            id="builder-name"
            className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--fd-ink)]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--fd-brand-soft)] text-[12px] text-[var(--fd-brand)]">
              2
            </span>
            {copy.builderStepName}
          </h2>
          <label htmlFor="campaign-name" className="fd-label">
            {copy.builderNameLabel}
          </label>
          <input
            id="campaign-name"
            className="fd-input h-11"
            maxLength={NAME_MAX}
            placeholder={copy.builderNamePlaceholder}
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setNameError(null);
            }}
            disabled={saving}
            aria-invalid={nameError ? true : undefined}
            aria-describedby={nameError ? "campaign-name-error" : "campaign-name-hint"}
            required
          />
          {nameError ? (
            <p
              id="campaign-name-error"
              role="alert"
              className="mt-1 text-[11px] text-[var(--fd-red-text)]"
            >
              {nameError}
            </p>
          ) : (
            <p id="campaign-name-hint" className="mt-1 text-[11px] text-[var(--fd-ink-subtle)]">
              {copy.builderNameHint}
            </p>
          )}
        </section>

        <section className="fd-card fd-card-pad mb-4" aria-labelledby="builder-template">
          <h2
            id="builder-template"
            className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--fd-ink)]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--fd-brand-soft)] text-[12px] text-[var(--fd-brand)]">
              3
            </span>
            {copy.builderStepTemplate}
          </h2>

          {templatesLoading ? (
            <div className="fd-skeleton h-11 w-full" />
          ) : templates.length === 0 ? (
            <div className="rounded-[var(--fd-radius-control)] border border-[var(--fd-line)]">
              <EmptyState
                icon={TriangleAlert}
                title={copy.builderNoTemplateTitle}
                description={copy.builderNoTemplateDescription}
                action={
                  isAdmin ? (
                    <Link
                      href="/settings/templates"
                      className="fd-btn fd-btn-secondary h-11"
                    >
                      {copy.builderOpenTemplates}
                    </Link>
                  ) : undefined
                }
              />
            </div>
          ) : (
            <>
              <label htmlFor="campaign-template" className="fd-label">
                {copy.builderTemplateLabel}
              </label>
              <select
                id="campaign-template"
                className="fd-input h-11"
                value={selectedTemplateId}
                onChange={(event) => setSelectedTemplateId(event.target.value)}
                disabled={saving}
              >
                {templates.map((template) => (
                  <option key={template.id} value={template.id}>
                    {template.name} —{" "}
                    {interpolate(copy.detailVersion, { version: template.version })}
                  </option>
                ))}
              </select>

              {unknownVariables.length > 0 && (
                <div className="mt-2 rounded-[var(--fd-radius-control)] bg-[var(--fd-amber-soft)] p-3 text-[12px] leading-6 text-[var(--fd-amber-text)]">
                  <p className="flex items-start gap-2">
                    <TriangleAlert size={15} className="mt-1 shrink-0" aria-hidden />
                    <span>
                      {interpolate(copy.builderUnknownVariables, {
                        variables: unknownVariables
                          .map((variable) => `{{${variable}}}`)
                          .join(separator),
                      })}
                    </span>
                  </p>
                  {isAdmin && selectedTemplate && (
                    <Link
                      href={`/settings/templates/${selectedTemplate.id}`}
                      className="mt-2 inline-flex min-h-11 items-center text-[12px] font-medium text-[var(--fd-brand)] hover:underline"
                    >
                      {copy.builderOpenTemplate}
                    </Link>
                  )}
                </div>
              )}

              <p className="mt-4 text-[11px] text-[var(--fd-ink-subtle)]">
                {copy.builderTemplateBodyNote}
              </p>
              <div className="mt-1">
                {detailLoading ? (
                  <div className="fd-skeleton h-32 w-full" />
                ) : templateDetail ? (
                  <TemplateBody
                    body={templateDetail.template_body}
                    className="max-h-[220px] overflow-y-auto"
                  />
                ) : (
                  <p className="rounded-[var(--fd-radius-control)] bg-[var(--fd-surface-alt)] p-4 text-[12px] text-[var(--fd-ink-muted)]">
                    {copy.builderTemplateBodyError}
                  </p>
                )}
              </div>
            </>
          )}

          {templatesError && (
            <p role="alert" className="mt-2 text-[11px] text-[var(--fd-red-text)]">
              {templatesError}
            </p>
          )}
        </section>

        <section
          className="rounded-[var(--fd-radius-card)] border border-[var(--fd-line)] bg-[var(--fd-surface-alt)] p-4"
          aria-labelledby="builder-checks"
        >
          <h2
            id="builder-checks"
            className="text-[12px] font-semibold text-[var(--fd-ink-muted)]"
          >
            {copy.builderChecksTitle}
          </h2>
          <ul className="mt-2 space-y-1.5 text-[12px]">
            <li className="flex items-center gap-2">
              {hasImport ? (
                <Check size={14} className="text-[var(--fd-green-text)]" aria-hidden />
              ) : (
                <Minus size={14} className="text-[var(--fd-ink-subtle)]" aria-hidden />
              )}
              {hasImport ? copy.builderCheckImportOk : copy.builderCheckImportMissing}
            </li>
            <li className="flex items-center gap-2">
              {trimmedName ? (
                <Check size={14} className="text-[var(--fd-green-text)]" aria-hidden />
              ) : (
                <Minus size={14} className="text-[var(--fd-ink-subtle)]" aria-hidden />
              )}
              {trimmedName ? copy.builderCheckNameOk : copy.builderCheckNameMissing}
            </li>
            <li className="flex items-center gap-2">
              {hasTemplate ? (
                <Check size={14} className="text-[var(--fd-green-text)]" aria-hidden />
              ) : (
                <Minus size={14} className="text-[var(--fd-ink-subtle)]" aria-hidden />
              )}
              {selectedTemplate
                ? `${selectedTemplate.name} — ${interpolate(copy.detailVersion, {
                    version: selectedTemplate.version,
                  })}`
                : copy.builderCheckTemplateMissing}
            </li>
          </ul>
        </section>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-[var(--fd-radius-control)] bg-[var(--fd-red-soft)] px-3 py-2 text-[12px] text-[var(--fd-red-text)]"
          >
            <p>{error}</p>
            {errorIsImport && (
              <Link
                href="/statements"
                className="mt-1 inline-flex min-h-11 items-center text-[12px] font-medium underline"
              >
                {copy.listViewStatements}
              </Link>
            )}
          </div>
        )}

        <div className="sticky bottom-0 z-20 mt-6 flex flex-col gap-3 rounded-t-[var(--fd-radius-card)] border border-[var(--fd-line)] bg-[var(--fd-surface)]/95 px-4 py-4 shadow-[var(--fd-shadow-pop)] backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[12px] text-[var(--fd-ink-muted)]">{copy.builderNoSend}</p>
            {disabledReason && (
              <p className="mt-0.5 text-[11px] text-[var(--fd-ink-subtle)]">
                {disabledReason} {copy.builderAfterCreate}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/campaigns" className="fd-btn fd-btn-secondary h-11">
              {copy.cancel}
            </Link>
            <button
              type="submit"
              className="fd-btn fd-btn-primary h-11"
              disabled={saving || importsLoading || !ready}
            >
              <Plus size={15} aria-hidden />
              {saving ? copy.builderCreating : copy.builderCreate}
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
