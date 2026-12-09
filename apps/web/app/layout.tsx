import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import { DocumentTitle } from "@/components/DocumentTitle";
import "./globals.css";

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FeeDesk — Fee Management",
  description: "School fee statement management and payment reminders.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={arabic.variable} suppressHydrationWarning>
      <body>
        <LanguageProvider>
          <DocumentTitle />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
