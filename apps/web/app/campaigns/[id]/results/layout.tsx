import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Message results — FeeDesk",
};

export default function CampaignResultsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
