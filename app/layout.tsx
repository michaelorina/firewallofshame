import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Firewall of Shame",
  description: "Where weak passwords go to be roasted.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { try { const pref = localStorage.getItem('theme') || 'system'; const m = window.matchMedia('(prefers-color-scheme: dark)'); const dark = pref === 'dark' || (pref === 'system' && m.matches); document.documentElement.classList.toggle('dark', dark); } catch (_) {} })();`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-dvh bg-[radial-gradient(1200px_800px_at_10%_10%,rgba(16,185,129,0.22),transparent),radial-gradient(900px_600px_at_90%_15%,rgba(34,197,94,0.18),transparent),linear-gradient(180deg,rgba(6,12,10,1),rgba(2,6,5,1))]`}
      >
        {children}
      </body>
    </html>
  );
}
