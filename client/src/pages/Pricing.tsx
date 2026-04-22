import { CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/SiteLayout";
import { assetUrls, pricingTiers } from "@/lib/siteContent";

/**
 * Design philosophy: Executive Signal Architecture.
 * Pricing should reduce ambiguity and speed qualification.
 * Keep the page premium, legible, and decisively structured.
 */
export default function Pricing() {
  return (
    <SiteLayout>
      <section className="container grid gap-12 py-16 lg:grid-cols-[0.86fr_1.14fr] lg:py-24">
        <div className="space-y-6">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
            Pricing
          </p>
          <h1 className="max-w-xl font-display text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            Clear entry points for different stages of AI adoption.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-white/66 sm:text-lg">
            Pricing exists to make fit easier to assess. Some teams need strategic direction. Others need a broader implementation path. The structure below gives visitors a faster way to understand how Go Tech can engage.
          </p>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-[0_28px_100px_rgba(0,0,0,0.3)]">
            <img src={assetUrls.pricing} alt="Abstract premium pricing grid visual" className="w-full rounded-[1.5rem] object-cover" />
          </div>
        </div>

        <div className="grid gap-5 lg:pt-10 xl:grid-cols-2">
          {pricingTiers.map((tier) => (
            <article
              key={tier.name}
              className={`relative rounded-[1.95rem] border p-7 shadow-[0_24px_100px_rgba(0,0,0,0.22)] ${
                tier.featured
                  ? "border-[rgba(255,184,77,0.28)] bg-[linear-gradient(180deg,rgba(255,184,77,0.14),rgba(255,255,255,0.04))]"
                  : "border-white/10 bg-[rgba(255,255,255,0.03)]"
              }`}
            >
              {tier.featured ? (
                <div className="absolute right-5 top-5 rounded-full border border-[rgba(255,184,77,0.22)] bg-[rgba(255,184,77,0.08)] px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-[var(--signal-amber)]">
                  Recommended
                </div>
              ) : null}
              <p className="font-display text-sm uppercase tracking-[0.28em] text-white/42">{tier.audience}</p>
              <h2 className="mt-7 font-display text-3xl font-semibold text-white">{tier.name}</h2>
              <p className="mt-2 font-display text-lg text-[var(--signal-amber)]">{tier.price}</p>
              <p className="mt-4 text-sm leading-7 text-white/64 sm:text-base">{tier.summary}</p>
              <div className="mt-7 space-y-3">
                {tier.items.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm leading-6 text-white/72">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--signal-amber)]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="container grid gap-6 py-14 lg:grid-cols-3 lg:py-20">
          {[
            {
              title: "Individual",
              copy: "Best when the need is focus, direction, and an informed first move into AI and workflow design.",
            },
            {
              title: "SMB",
              copy: "Best for businesses that already know they need operating leverage and want a practical implementation path.",
            },
            {
              title: "Enterprise and custom",
              copy: "Best for broader initiatives that require governance, coordination, integrations, or strategic partnership packaging.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-[1.8rem] border border-white/10 bg-white/[0.03] p-7">
              <h3 className="font-display text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/62 sm:text-base">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-16 lg:py-24">
        <div className="grid gap-8 rounded-[2.3rem] border border-[rgba(255,184,77,0.16)] bg-[radial-gradient(circle_at_top_left,_rgba(255,184,77,0.14),_rgba(7,10,15,0.92)_50%)] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.3)] lg:grid-cols-[1fr_auto] lg:items-end sm:p-10">
          <div className="space-y-5">
            <p className="font-display text-xs uppercase tracking-[0.34em] text-white/52">Need custom scoping?</p>
            <h2 className="max-w-3xl font-display text-4xl font-semibold text-white sm:text-5xl">
              If the business case is unique, the right answer is a direct conversation, not a forced package.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-white/66">
              For partnership-led work, complex rollouts, or cross-functional systems, the custom path keeps the conversation aligned with the actual opportunity.
            </p>
          </div>
          <Button asChild className="h-14 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground shadow-[0_18px_40px_rgba(255,176,82,0.22)]">
            <Link href="/contact">Call sales / start a conversation</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
