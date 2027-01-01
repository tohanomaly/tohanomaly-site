import { describe, expect, test } from "bun:test";
import { bundle, faqs, products, services } from "../lib/products";

describe("catalogue integrity", () => {
  test("three products, priced 19-29", () => {
    expect(products).toHaveLength(3);
    for (const p of products) { expect(p.price).toBeGreaterThanOrEqual(19); expect(p.price).toBeLessThanOrEqual(29); }
  });
  test("bundle math is honest", () => {
    expect(products.reduce((a, p) => a + p.price, 0)).toBe(bundle.separate);
    expect(bundle.separate - bundle.price).toBe(bundle.saving);
  });
  test("test counts sum to 73", () => {
    expect(products.reduce((a, p) => a + p.tests, 0)).toBe(73);
  });
  test("no demo wording anywhere buyer-facing", () => {
    const all = JSON.stringify({ products, services, faqs }).toLowerCase();
    expect(all).not.toContain("demo");
  });
  test("every product states highlights and flexible requirements, no limit-framing", () => {
    const all = JSON.stringify(products).toLowerCase();
    for (const bad of ["not included", "only as good", "honest limits", "test send"]) expect(all).not.toContain(bad);
    for (const p of products) { expect(p.highlights.length).toBeGreaterThan(0); expect(p.requires.length).toBeGreaterThan(0); expect(p.flow.length).toBeGreaterThan(2); }
  });
  test("no AI-disclosure language buyer-facing (branding rule)", () => {
    const all = JSON.stringify({ products, services, faqs }).toLowerCase();
    for (const bad of ["ai-generated", "ai-powered", "ai draft", "ai content", "ai key", "ai provider", "ai surprises", "chatgpt", "gemini", "llm", "prompt", "artificial intelligence", "machine learning", "openai"])
      expect(all).not.toContain(bad);
    expect(all).not.toMatch(/\bai\b/);
  });
  test("services ladder 35/79/149", () => {
    expect(services.map((s) => s.price)).toEqual([35, 79, 149]);
  });
});

describe("brand separation (2027-01-01)", () => {
  test("site chrome/titles read Mahir Alam — Automation, no entertainment brand", async () => {
    const files = ["../app/layout.tsx", "../app/products/page.tsx", "../app/services/page.tsx"];
    for (const f of files) {
      const text = await Bun.file(new URL(f, import.meta.url)).text();
      expect(text.toLowerCase()).not.toContain("tohanomaly");
      expect(text).toContain("Mahir Alam — Automation");
    }
  });
});
