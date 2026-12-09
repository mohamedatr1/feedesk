import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Statements — FeeDesk",
};

export default function StatementsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
