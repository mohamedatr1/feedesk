import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Message details — FeeDesk",
};

export default function MessageDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
