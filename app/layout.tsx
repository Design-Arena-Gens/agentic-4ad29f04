import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "بناء إشكالية علمية منهجية",
  description:
    "أداة تفاعلية لصياغة إشكالية علمية وفق منهجية أكاديمية باللغة العربية.",
  metadataBase: new URL("https://agentic-4ad29f04.vercel.app")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
