import type { Metadata } from "next";
import { Check, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FlowDiagram, ProductCard } from "@/components/sections/product-card";
import { Faq } from "@/components/sections/faq";
import { bundle, products, waitlistHref } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products — Mahir Alam — Automation (n8n workflows)",
  description: "Instant Lead Alerts $29, Content Pipeline $29, FAQ Bot $19, Complete Bundle $49. One-time price, setup guide, 30-day setup support, 14-day fix-or-refund.",
};

export default function Products() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-16 text-center sm:px-6">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Automation products</h1>
        <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
          Complete n8n workflows with plain-language setup guides. One-time price,
          your accounts, your keys. Checkout is opening soon — join the waitlist for the link.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {products.map((p, i) => <ProductCard key={p.slug} product={p} featured={i === 0} />)}
        </div>
        <Card className="mt-6 flex flex-col items-center justify-between gap-4 border-emerald-400/40 bg-emerald-400/5 sm:flex-row">
          <div>
            <h2 className="text-xl font-bold">Complete Bundle — all three</h2>
            <p className="mt-1 text-sm text-zinc-400">Every workflow, every guide, one licence for your business. Save ${bundle.saving}.</p>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-3xl font-extrabold">${bundle.price} <span className="text-base font-medium text-zinc-500 line-through">${bundle.separate}</span></p>
            <Button href={waitlistHref}>Get the bundle — ${bundle.price}</Button>
          </div>
        </Card>
      </section>

      {products.map((p) => (
        <section key={p.slug} id={p.slug} className="border-t border-zinc-800">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold">{p.name} <span className="text-base font-medium text-zinc-400">{p.audience}</span></h2>
              <p className="mt-3 leading-relaxed text-zinc-300">{p.outcome}</p>
              <div className="mt-5"><FlowDiagram steps={p.flow} label={p.name} /></div>
              <p className="mt-5 text-sm text-zinc-400">Setup {p.setupMinutes} · {p.tests} automated tests · ${p.price} one-time</p>
              <Button href={waitlistHref} className="mt-5">Get {p.name} — ${p.price}</Button>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-semibold">Works with what you have</h3>
                <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                  {p.requires.map((r) => <li key={r} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-emerald-400" aria-hidden />{r}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Why businesses love it</h3>
                <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                  {p.highlights.map((r) => <li key={r} className="flex gap-2"><Sparkles className="mt-0.5 size-4 shrink-0 text-amber-400" aria-hidden />{r}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="border-t border-zinc-800 bg-zinc-900/40">
        <div className="mx-auto max-w-3xl px-4 py-14 text-sm leading-relaxed text-zinc-400 sm:px-6">
          <h2 className="text-xl font-bold text-zinc-100">Licence &amp; refunds</h2>
          <p className="mt-3">One licence covers one business. Resale and redistribution are not allowed; multi-client licensing is available on request. 14-day fix-or-refund applies if a file is defective or not as described and we cannot fix it. You keep full control of your own accounts and any provider costs.</p>
        </div>
      </section>
      <Faq />
    </>
  );
}
