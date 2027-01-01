import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Badge, Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Faq } from "@/components/sections/faq";
import { CONTACT_EMAIL, services } from "@/lib/products";

export const metadata: Metadata = {
  title: "Installed for you — Mahir Alam — Automation setup service",
  description: "Done-for-you n8n automation setup: fixed price from $35, connected to your accounts, tested with you, 14-day fix warranty.",
};

const steps = [
  { t: "Tell us the job", d: "Email what should happen — e.g. “alert me on Telegram when the form is submitted.” We confirm scope and fixed price before any work." },
  { t: "We build in your accounts", d: "Workflow installed in your n8n, connected to your Telegram, Sheets or inbox. Your keys never leave your accounts." },
  { t: "Tested with you", d: "We run a live test together, hand over notes, and cover fixes for 14 days (30 on Complete)." },
];

export default function Services() {
  const mail = (pkg: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Automation setup — ${pkg}`)}&body=${encodeURIComponent("Hi, I'd like the " + pkg + " package. My business is: \nWhat I want automated: ")}`;
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-16 text-center sm:px-6">
        <Badge>Fixed price · No retainer</Badge>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">Automation, installed and tested for you</h1>
        <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
          Prefer not to touch n8n? We install the workflow in your accounts, connect
          everything, and verify it with a live test. You own the result outright.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((s) => (
            <Card key={s.name} className={s.featured ? "border-emerald-400/50 shadow-[0_0_40px_-12px_rgba(52,211,153,0.35)]" : undefined}>
              {s.featured && <Badge className="mb-3">Most complete value</Badge>}
              <h2 className="text-xl font-bold">{s.name}</h2>
              <p className="text-sm text-zinc-400">{s.blurb}</p>
              <p className="mt-4 flex items-baseline gap-2"><span className="text-4xl font-extrabold">${s.price}</span><span className="text-sm text-zinc-400">fixed price</span></p>
              <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                {s.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-emerald-400" aria-hidden />{f}</li>)}
              </ul>
              <Button href={mail(s.name)} className="mt-6 w-full">Start with {s.name} — ${s.price}</Button>
            </Card>
          ))}
        </div>
        <p className="mt-4 text-center text-sm text-zinc-500">New service, no reviews yet — fixed scope, fixed price, and a fix warranty instead of promises.</p>
      </section>

      <section className="border-y border-zinc-800 bg-zinc-900/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight">How it works</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.t}><Card className="h-full">
                <span className="grid size-9 place-items-center rounded-full bg-emerald-400 font-bold text-zinc-950">{i + 1}</span>
                <h3 className="mt-4 font-bold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.d}</p>
              </Card></li>
            ))}
          </ol>
        </div>
      </section>
      <Faq />
    </>
  );
}
