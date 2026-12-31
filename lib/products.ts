export interface Product {
  slug: string;
  name: string;
  audience: string;
  tagline: string;
  price: number;
  setupMinutes: string;
  tests: number;
  outcome: string;
  includes: string[];
  requires: string[];
  highlights: string[];
  flow: string[];
  accent: string;
}

export const products: Product[] = [
  {
    slug: "instant-lead-alerts",
    name: "Instant Lead Alerts",
    audience: "for service businesses",
    tagline: "Telegram alert + customer auto-reply + Sheets log, the second a form is submitted",
    price: 29,
    setupMinutes: "15–40 min",
    tests: 29,
    outcome: "Reply to new enquiries in under a minute instead of hours — speed is what wins the job.",
    includes: ["Importable n8n workflow (one click)", "Step-by-step setup guide for non-technical owners", "Spam honeypot + validation built in", "30 days of setup support by email"],
    requires: ["Works with Google Forms, Typeform, your website form, or any form tool you already use", "Free Telegram, Gmail and Google Sheets accounts", "n8n Cloud or self-hosted — setup guide covers both, help included"],
    highlights: ["Every submission alerts you instantly — nothing slips through, even repeats", "Customer auto-reply sent for you, in your wording", "Every lead logged to Sheets automatically, ready to follow up"],
    flow: ["Form submitted", "Validated", "Telegram alert", "Auto-reply", "Sheets log"],
    accent: "emerald",
  },
  {
    slug: "content-pipeline",
    name: "Content Pipeline",
    audience: "for creators and small teams",
    tagline: "RSS in, drafts prepared for your approval out — queued in Sheets for your approval",
    price: 29,
    setupMinutes: "20–45 min",
    tests: 22,
    outcome: "Wake up to draft posts waiting for approval instead of a blank page.",
    includes: ["Importable n8n workflow (one click)", "Dedupe, HTML cleanup and batch caps built in", "Weak drafts flagged for manual review — never silent garbage", "30 days of setup support by email"],
    requires: ["Any RSS feed or blog you want to turn into posts", "Google Sheets + Telegram (free) for your approval queue", "Draft service account — setup guide walks you through connecting it"],
    highlights: ["Human-in-the-loop quality control: nothing publishes without your approval", "Smart dedupe and cleanup, so drafts are ready to review, not raw noise", "Telegram ping when fresh drafts are waiting for you"],
    flow: ["RSS feed", "Clean + dedupe", "prepared draft", "Approval queue", "Telegram alert"],
    accent: "violet",
  },
  {
    slug: "faq-bot",
    name: "FAQ Bot with Human Escalation",
    audience: "for shops and support inboxes",
    tagline: "Instant answers to repeat questions, humans only where they matter",
    price: 19,
    setupMinutes: "10–30 min",
    tests: 22,
    outcome: "Customers get answers at 2 a.m.; you only see the questions that need a person.",
    includes: ["Importable n8n workflow (one click)", "6 ready FAQ topics, edit in plain language", "Telegram escalation for anything unmatched", "Fast, predictable answers with no per-message cost"],
    requires: ["Connects to your website, Google Form, or chat tool — setup help included", "Free Telegram account for human escalation", "Your FAQ answers in plain language — edit anytime, no code"],
    highlights: ["Instant, predictable answers in your exact wording — full control, full control of every word", "Anything tricky escalates straight to a human on Telegram", "Update answers in minutes as prices and policies change"],
    flow: ["Customer asks", "FAQ match", "Instant answer", "No match?", "Human alert"],
    accent: "amber",
  },
];

export const bundle = { price: 49, separate: 77, saving: 28 };

export const services = [
  { name: "Starter", price: 35, blurb: "One workflow, installed and tested", features: ["1 workflow of your choice", "Connected to your accounts", "Live-tested with you before handover", "14-day fix warranty", "3-day delivery"] },
  { name: "Growth", price: 79, blurb: "Two workflows + customisation", features: ["2 workflows, installed and tested", "Wording, fields and routing customised", "Handover walkthrough", "14-day fix warranty", "5-day delivery"], featured: true },
  { name: "Complete", price: 149, blurb: "All three, end to end", features: ["All 3 workflows, installed and tested", "Full customisation to your business", "Handover walkthrough + notes", "30-day fix warranty", "7-day delivery"] },
];

export const faqs = [
  { q: "Is this done-for-you or do I install it?", a: "Products are templates plus a plain-language setup guide you install in 10–45 minutes. If you would rather not touch it, the installed-for-you service connects and tests everything in your accounts." },
  { q: "Do I need to code?", a: "No for standard setup. You import the workflow into n8n, connect your own accounts, and follow the guide. Customisation steps are explained in plain language." },
  { q: "Are my credentials safe?", a: "Yes. Files contain placeholders only. You connect your own accounts inside your own n8n — never send API keys to us or anyone else." },
  { q: "What else do I have to pay for?", a: "Your n8n plan (or free self-hosting), plus any draft-service usage on the Content Pipeline billed by that provider. Telegram, Gmail and Sheets are free tiers for most small businesses." },
  { q: "Why are there no reviews yet?", a: "These products are new, so instead of inventing proof we show verifiable proof: 73 automated tests across the catalogue, a guided first live test in your own accounts, and a 14-day fix-or-refund promise." },
  { q: "What if it does not work for me?", a: "14-day fix-or-refund: if the workflow is defective or not as described and we cannot fix it, you get a refund. Change-of-mind after download is not refundable where platform rules allow that distinction." },
  { q: "Can I resell it or use it for clients?", a: "The licence covers one business. Resale and redistribution are not allowed; ask about multi-client licensing if you install for clients." },
  { q: "Will it work with Google Forms?", a: "Yes. Google Forms, Typeform, your website form, or any tool that can send data to n8n works. The setup guide covers the common options, and setup support is included if you get stuck." },
  { q: "Do drafts publish automatically?", a: "No — and that is by design. The Content Pipeline queues every draft for your approval first, so your voice and quality control stay in charge. Approve in Sheets, then publish." },
  { q: "How do I know it works in my accounts?", a: "The guide ends with a guided first live test, so you see the alert, reply, draft, or answer arrive in your own accounts before you rely on it." },
  { q: "How do I buy?", a: "Checkout is being set up. Join the waitlist by email and you will get the purchase link first, at the prices shown here." },
];

export const CONTACT_EMAIL = "tohanomaly@gmail.com";
export const waitlistHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Waitlist — automation products")}&body=${encodeURIComponent("Hi, please send me the purchase link when checkout opens. I'm interested in: ")}`;
