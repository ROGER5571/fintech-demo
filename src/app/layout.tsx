import type { Metadata } from "next";
import { PWARegistrar } from "@/components/PWARegistrar";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZenithPay UK",
  description: "Premium mobile-first banking demo with installable PWA support",
  manifest: "/manifest.webmanifest",
  applicationName: "ZenithPay UK",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ZenithPay UK",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: "/icon",
    apple: "/apple-icon",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <PWARegistrar />
        {children}
      </body>
    </html>
  );
}
