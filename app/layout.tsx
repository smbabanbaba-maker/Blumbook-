import "./globals.css";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "SYBANO — Talk. Share. Bloom.",
  description: "A home for conversations, communities and stories that matter. Join SYBANO.",
  applicationName: "SYBANO",
  icons: { icon: "/logo.svg" },
  manifest: "/manifest.webmanifest",
};
export const viewport: Viewport = { themeColor: "#FFFFFF", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
