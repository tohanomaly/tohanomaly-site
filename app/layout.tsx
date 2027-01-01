import type { Metadata } from "next";
import Link from "next/link";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL, waitlistHref } from "@/lib/products";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mahir Alam — Automation: n8n automations that answer, alert and draft for you",
  description: "Ready-to-install n8n workflows for small businesses: instant lead alerts, content pipeline, FAQ bot with human escalation. One-time price, setup guide and 30-day setup support included.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
              <span className="grid size-8 place-items-center rounded-lg bg-emerald-400 text-zinc-950"><Zap className="size-5" aria-hidden /></span>
              Mahir Alam — Automation
            </Link>
            <nav className="hidden items-center gap-6 text-sm text-zinc-300 sm:flex" aria-label="Main">
              <Link className="hover:text-white" href="/products/">Products</Link>
              <Link className="hover:text-white" href="/services/">Installed for you</Link>
              <Link className="hover:text-white" href="/#faq">FAQ</Link>
            </nav>
            <Button href={waitlistHref} className="px-4 py-2">Join waitlist</Button>
          </div>
        <nav className="flex justify-center gap-6 border-t border-zinc-900 py-2 text-sm text-zinc-300 sm:hidden" aria-label="Mobile">
            <Link href="/products/">Products</Link><Link href="/services/">Installed for you</Link><Link href="/#faq">FAQ</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="border-t border-zinc-800">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 text-sm text-zinc-400 sm:grid-cols-3 sm:px-6">
            <div>
              <p className="font-bold text-zinc-100">Mahir Alam — Automation</p>
              <p className="mt-2">Small automations that save real hours. Built with n8n, tested before they ship.</p>
            </div>
            <div>
              <p className="font-semibold text-zinc-200">Products</p>
              <ul className="mt-2 space-y-1">
                <li><Link className="hover:text-white" href="/products/">All products &amp; bundle</Link></li>
                <li><Link className="hover:text-white" href="/services/">Installed-for-you service</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-zinc-200">Contact</p>
              <p className="mt-2"><a className="text-emerald-300 hover:text-emerald-200" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
              <p className="mt-2">One-business licence. 14-day fix-or-refund on defective or misdescribed files.</p>
            </div>
          </div>
          <p className="border-t border-zinc-900 py-4 text-center text-xs text-zinc-500">© 2027 Mahir Alam — Automation. Not affiliated with n8n, Telegram, or Google.</p>
        </footer>
      </body>
    </html>
  );
}
