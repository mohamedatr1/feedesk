import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Change password — FeeDesk",
};

export default function ChangePasswordLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
