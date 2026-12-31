import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SYBANO — Connect beyond limits",
  description: "A modern place to connect, share and build communities."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}