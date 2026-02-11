import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "GuideDot - Never Miss a Click in a Live Demo",
  description:
    "Invisible AI-guided overlay dots for Sales Engineers. Build perfect demo flows, ingest enablement data, and deliver consistent demos every time.",
};

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-violet-500/20 group-hover:bg-violet-500/30 transition-colors" />
            <div className="w-3.5 h-3.5 rounded-full bg-violet-500 animate-pulse-dot" />
          </div>
          <span className="text-lg font-semibold text-text-primary tracking-tight">
            GuideDot
          </span>
        </Link>
        <nav className="flex items-center gap-1">
          {[
            { href: "/", label: "Home" },
            { href: "/builder", label: "Builder" },
            { href: "/flows", label: "Flows" },
            { href: "/enablement", label: "Enablement" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm text-text-secondary hover:text-text-primary hover:bg-white/5 rounded-lg transition-all duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border-default bg-bg-surface/50">
      <div className="mx-auto max-w-7xl px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-violet-500" />
          <span className="text-sm text-text-tertiary">GuideDot</span>
        </div>
        <p className="text-sm text-text-tertiary">
          Built by{" "}
          <a
            href="https://github.com/MithunXcpu"
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-400 hover:text-violet-500 transition-colors"
          >
            Mithun
          </a>
        </p>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main className="pt-20 min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
