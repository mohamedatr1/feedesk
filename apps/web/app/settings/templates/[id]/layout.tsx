import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Template version — FeeDesk",
};

export default function TemplateVersionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
