import { BellRing, FileText, MessagesSquare, ShieldCheck, Timer, Wrench } from "lucide-react";
import { Badge, Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/sections/product-card";
import { Faq } from "@/components/sections/faq";
import { bundle, products, waitlistHref } from "@/lib/products";

const pains = [
  { icon: BellRing, title: "Leads go cold while you work", text: "A form enquiry sits unread for hours. The customer books whoever replies first — usually not you." },
  { icon: FileText, title: "Content starts from a blank page", text: "You know you should post, but research and drafting eat the evening before anything is written." },
  { icon: MessagesSquare, title: "The same questions, all day", text: "Prices, hours, delivery — repeat questions interrupt real work and still get answered late." },
];

const proof = [
  { value: "73", label: "automated tests across the catalogue" },
  { value: "10–45 min", label: "typical setup, guide included" },
  { value: "One-time", label: "price — no subscription to us" },
  { value: "14-day", label: "fix-or-refund guarantee" },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_50%_-10%,rgba(52,211,153,0.16),transparent)]" />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 text-center sm:px-6 sm:pt-28">
          <Badge>Built with n8n · Ready to install</Badge>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Your business, answering and alerting <span className="text-emerald-400">while you work</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Three ready-to-install n8n workflows for small businesses: instant lead alerts,
            content drafts prepared for your approval, and an FAQ bot that escalates to a human.
            Import, connect your accounts, test — done.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/products/">See products — from $19</Button>
            <Button href="/services/" variant="secondary">Have it installed for you</Button>
          </div>
          <p className="mt-4 text-sm text-zinc-500">One-time price · Setup guide included · 14-day fix-or-refund</p>
          <dl className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-6 border-y border-zinc-800 py-8 lg:grid-cols-4">
            {proof.map((p) => (
              <div key={p.label}>
                <dt className="sr-only">{p.label}</dt>
                <dd className="text-2xl font-extrabold text-emerald-300">{p.value}</dd>
                <dd className="mt-1 text-sm text-zinc-400">{p.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight">Sound familiar?</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pains.map((p) => (
            <Card key={p.title}>
              <p.icon className="size-7 text-emerald-400" aria-hidden />
              <h3 className="mt-4 font-bold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight">Pick your automation</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-zinc-400">
          Each product is a complete workflow plus a plain-language setup guide.
          Or take all three in the bundle for ${bundle.price} instead of ${bundle.separate}.
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {products.map((p, i) => <ProductCard key={p.slug} product={p} featured={i === 0} />)}
        </div>
        <Card className="mt-6 flex flex-col items-center justify-between gap-4 border-emerald-400/40 bg-emerald-400/5 sm:flex-row">
          <div>
            <h3 className="text-xl font-bold">Complete Bundle — all three workflows</h3>
            <p className="mt-1 text-sm text-zinc-400">Lead alerts, content pipeline and FAQ bot. Save ${bundle.saving} versus buying separately.</p>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-3xl font-extrabold">${bundle.price} <span className="text-base font-medium text-zinc-500 line-through">${bundle.separate}</span></p>
            <Button href={waitlistHref}>Get the bundle</Button>
          </div>
        </Card>
      </section>

      <section className="border-y border-zinc-800 bg-zinc-900/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">New products, honest proof</h2>
            <p className="mt-4 leading-relaxed text-zinc-400">
              No reviews yet — so instead of inventing them, here is what you can verify:
              every workflow&apos;s logic is covered by 73 automated tests, and setup ends
              with a guided first live test in your own accounts. If a file is defective or not as described and we cannot fix it,
              you get a refund within 14 days.
            </p>
          </div>
          <ul className="space-y-4">
            {[
              { icon: ShieldCheck, t: "Your keys stay yours", d: "Files contain placeholders only. You connect your own accounts inside your own n8n." },
              { icon: Timer, t: "Fast to value", d: "Import in one click, follow the guide, see it work live in your accounts. Most setups finish under an hour." },
              { icon: Wrench, t: "Support included", d: "30 days of email support for setup questions on the unmodified workflow." },
            ].map((x) => (
              <li key={x.t} className="flex gap-4">
                <x.icon className="mt-1 size-6 shrink-0 text-emerald-400" aria-hidden />
                <div><h3 className="font-bold">{x.t}</h3><p className="mt-1 text-sm text-zinc-400">{x.d}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq />

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <Card className="bg-[radial-gradient(40rem_16rem_at_50%_0%,rgba(52,211,153,0.14),transparent)] py-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight">Be first when checkout opens</h2>
          <p className="mx-auto mt-3 max-w-lg text-zinc-400">Join the waitlist and get the purchase link first, at the prices shown here. One email, no spam.</p>
          <Button href={waitlistHref} className="mt-6">Join the waitlist</Button>
        </Card>
      </section>
    </>
  );
}
