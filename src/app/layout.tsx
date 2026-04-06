import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Spectrum Ignition Motors | Drive-Sync Ecosystem",
  description: "High-end automotive lifecycle management and ERP platform.",
  keywords: ["Land Rover Specialist", "4x4 Care", "Diagnostics", "Engine Overhaul", "Spectrum Ignition Motors"],
};

export const viewport: Viewport = {
  themeColor: '#0a0c0a',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ colorScheme: 'dark' }}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body style={{ backgroundColor: '#0a0c0a', color: '#f0f0f0' }}>
        <main style={{ minHeight: '100vh', position: 'relative' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
