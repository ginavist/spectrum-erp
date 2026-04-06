import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Spectrum Ignition Motors | Drive-Sync Ecosystem",
  description: "High-end automotive lifecycle management and ERP platform.",
  keywords: ["Land Rover Specialist", "4x4 Care", "Diagnostics", "Engine Overhaul", "Spectrum Ignition Motors"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body suppressHydrationWarning>
        <main style={{ minHeight: '100vh', position: 'relative' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
