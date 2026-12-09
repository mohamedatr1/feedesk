import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Template editor — FeeDesk",
};

export default function TemplateEditorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
