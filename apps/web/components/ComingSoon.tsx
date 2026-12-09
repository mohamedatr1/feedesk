"use client";

import type { LucideIcon } from "lucide-react";
import { Protected } from "@/components/Protected";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { useAuthCopy } from "@/lib/copy/auth";

export function ComingSoon({
  active,
  title,
  subtitle,
  description,
  icon,
  requireAdmin = false,
}: {
  active: string;
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  requireAdmin?: boolean;
}) {
  const copy = useAuthCopy();
  return (
    <Protected active={active} requireAdmin={requireAdmin}>
      <PageHeader title={title} subtitle={subtitle} />
      <div className="fd-card">
        <EmptyState icon={icon} title={copy.comingSoon} description={description} />
      </div>
    </Protected>
  );
}
