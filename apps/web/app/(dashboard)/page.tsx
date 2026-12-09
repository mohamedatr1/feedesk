import type { Metadata } from "next";
import { Protected } from "@/components/Protected";
import { DashboardView } from "@/components/dashboard/DashboardView";

export const metadata: Metadata = {
  title: "Dashboard — FeeDesk",
};

export default function DashboardPage() {
  return (
    <Protected active="/">
      <DashboardView />
    </Protected>
  );
}
