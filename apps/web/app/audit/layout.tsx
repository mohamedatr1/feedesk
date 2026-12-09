import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Audit log — FeeDesk",
};

export default function AuditLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
