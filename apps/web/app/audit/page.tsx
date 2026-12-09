"use client";

import { useCallback, useEffect, useState } from "react";
import { Inbox, RefreshCw } from "lucide-react";
import { api, apiErrorMessage, formatDateTime, formatNumber, type AuditEvent } from "@/lib/api";
import { interpolate, useI18n } from "@/lib/i18n";
import { useAuditCopy } from "@/lib/copy/audit";
import { useDateLocale, useSession } from "@/lib/session";
import { Protected } from "@/components/Protected";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import {
  activityActionLabel,
  activityEntityLabel,
  shortId,
} from "@/components/activity/activity-format";

function AuditContent() {
  const { settings } = useSession();
  const { locale } = useI18n();
  const copy = useAuditCopy();
  const dateLocale = useDateLocale();
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [total, setTotal] = useState(0);
  const [actors, setActors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    api
      .audit(1, 25)
      .then((data) => {
        if (!mounted) return;
        setEvents(data.items);
        setTotal(data.total);
      })
      .catch((err: unknown) => {
        if (!mounted) return;
        setError(
          apiErrorMessage(err, locale, { ar: copy.loadError, en: copy.loadError }),
        );
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    // Admin-only page: use the users list to show actor names instead of raw IDs.
    api
      .listUsers()
      .then((users) => {
        if (!mounted) return;
        setActors(Object.fromEntries(users.map((user) => [user.id, user.username])));
      })
      .catch(() => undefined);

    return () => {
      mounted = false;
    };
  }, [reloadKey, locale, copy.loadError]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  const subtitle = loading
    ? copy.subtitle
    : interpolate(copy.subtitleWithTotal, { count: formatNumber(total) });

  return (
    <>
      <PageHeader title={copy.title} subtitle={subtitle} />

      {error ? (
        <div role="alert" className="fd-card fd-card-pad text-[13px] text-[var(--fd-red-text)]">
          {error}
        </div>
      ) : (
        <section className="fd-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="fd-table min-w-[720px]" aria-busy={loading}>
              <caption className="sr-only">{copy.caption}</caption>
              <thead>
                <tr>
                  <th scope="col">{copy.colAction}</th>
                  <th scope="col">{copy.colUser}</th>
                  <th scope="col">{copy.colEntity}</th>
                  <th scope="col">{copy.colId}</th>
                  <th scope="col">{copy.colDateTime}</th>
                </tr>
              </thead>
              <tbody>
                {loading &&
                  Array.from({ length: 4 }).map((_, index) => (
                    <tr key={`skeleton-${index}`}>
                      <td colSpan={5}>
                        <div className="fd-skeleton h-6 w-full" />
                      </td>
                    </tr>
                  ))}

                {!loading &&
                  events.map((event) => {
                    const actorName =
                      (event.actor_user_id ? actors[event.actor_user_id] : null) ??
                      shortId(event.actor_user_id);
                    return (
                      <tr key={event.id}>
                        <td>
                          <p className="font-medium text-[var(--fd-ink)]">
                            {activityActionLabel(event.action, locale) ?? event.action}
                          </p>
                          <p
                            className="font-mono text-[11px] text-[var(--fd-ink-subtle)]"
                            dir="ltr"
                          >
                            {event.action}
                          </p>
                        </td>
                        <td>
                          {actorName ? (
                            <bdi dir="ltr">{actorName}</bdi>
                          ) : (
                            <span className="text-[var(--fd-ink-subtle)]">—</span>
                          )}
                        </td>
                        <td>{activityEntityLabel(event.entity_type, locale)}</td>
                        <td>
                          {event.entity_id ? (
                            <details>
                              <summary
                                className="cursor-pointer font-mono text-[11px] text-[var(--fd-ink-muted)]"
                                dir="ltr"
                              >
                                {shortId(event.entity_id)}
                              </summary>
                              <p
                                className="mt-1 break-all font-mono text-[11px] text-[var(--fd-ink-subtle)]"
                                dir="ltr"
                              >
                                {event.entity_id}
                              </p>
                            </details>
                          ) : (
                            <span className="text-[var(--fd-ink-subtle)]">—</span>
                          )}
                        </td>
                        <td className="whitespace-nowrap tabular-nums">
                          <bdi dir="ltr">
                            {formatDateTime(event.created_at, {
                              locale: dateLocale,
                              timeZone: settings?.timezone,
                            })}
                          </bdi>
                        </td>
                      </tr>
                    );
                  })}

                {!loading && events.length === 0 && (
                  <tr>
                    <td colSpan={5}>
                      <EmptyState
                        icon={Inbox}
                        title={copy.emptyTitle}
                        description={copy.emptyDescription}
                      />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-[var(--fd-line)] px-5 py-3 text-[11px] text-[var(--fd-ink-subtle)]">
            <span>
              {loading
                ? copy.loadingEvents
                : interpolate(copy.showing, {
                    shown: formatNumber(events.length),
                    total: formatNumber(total),
                  })}
            </span>
            <button
              type="button"
              onClick={reload}
              disabled={loading}
              className="fd-btn fd-btn-ghost h-11 px-3 text-[12px]"
            >
              <RefreshCw size={14} aria-hidden />
              {copy.refresh}
            </button>
          </div>
        </section>
      )}
    </>
  );
}

export default function AuditPage() {
  return (
    <Protected active="/audit" requireAdmin>
      <AuditContent />
    </Protected>
  );
}
