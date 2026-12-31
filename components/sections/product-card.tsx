import { ArrowRight, Check, Clock, FlaskConical } from "lucide-react";
import { Badge, Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { waitlistHref, type Product } from "@/lib/products";

export function FlowDiagram({ steps, label }: { steps: string[]; label: string }) {
  return (
    <div role="img" aria-label={`${label} workflow: ${steps.join(", then ")}`} className="flex flex-wrap items-center gap-1.5">
      {steps.map((s, i) => (
        <span key={s} className="flex items-center gap-1.5">
          <span className="rounded-md border border-zinc-700 bg-zinc-950 px-2 py-1 text-[11px] font-medium text-zinc-200">{s}</span>
          {i < steps.length - 1 && <ArrowRight className="size-3 text-emerald-400" aria-hidden />}
        </span>
      ))}
    </div>
  );
}

export function ProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  return (
    <Card className={"flex h-full flex-col " + (featured ? "border-emerald-400/50 shadow-[0_0_40px_-12px_rgba(52,211,153,0.35)]" : "")}>
      {featured && <Badge className="mb-3">Start here</Badge>}
      <h3 className="text-xl font-bold">{product.name}</h3>
      <p className="text-sm text-zinc-400">{product.audience}</p>
      <p className="mt-3 text-sm leading-relaxed text-zinc-300">{product.tagline}</p>
      <div className="mt-4"><FlowDiagram steps={product.flow} label={product.name} /></div>
      <p className="mt-5 flex items-baseline gap-2">
        <span className="text-4xl font-extrabold tracking-tight">${product.price}</span>
        <span className="text-sm text-zinc-400">one-time</span>
      </p>
      <ul className="mt-4 space-y-2 text-sm text-zinc-300">
        {product.includes.map((f) => (
          <li key={f} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-emerald-400" aria-hidden />{f}</li>
        ))}
      </ul>
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500">
        <span className="flex items-center gap-1"><Clock className="size-3.5" aria-hidden /> Setup {product.setupMinutes}</span>
        <span className="flex items-center gap-1"><FlaskConical className="size-3.5" aria-hidden /> {product.tests} automated tests</span>
      </p>
      <div className="h-6" /><Button href={waitlistHref} className="mt-auto w-full translate-y-0 pt-3 [margin-top:auto]">Get {product.name} — ${product.price}</Button>
      <p className="mt-2 text-center text-xs text-zinc-500">Checkout opening soon · waitlist gets the link first</p>
    </Card>
  );
}
