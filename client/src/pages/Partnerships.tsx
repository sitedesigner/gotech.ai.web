import { ArrowUpRight, RadioTower, ShoppingBag, Tv } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/SiteLayout";
import { assetUrls, partnerships } from "@/lib/siteContent";

/**
 * Design philosophy: Executive Signal Architecture.
 * Partnerships should feel strategic, market-aware, and grounded in business relevance.
 * Avoid shallow logo-wall treatment and explain what each relationship signals.
 */
export default function Partnerships() {
  const icons = [Tv, ShoppingBag, RadioTower];

  return (
    <SiteLayout>
      <section className="container grid gap-12 py-16 lg:grid-cols-[0.88fr_1.12fr] lg:py-24">
        <div className="space-y-6">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
            Partnerships
          </p>
          <h1 className="max-w-xl font-display text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            Strategic relationships should explain where Go Tech creates leverage in the market.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-white/66 sm:text-lg">
            Instead of burying partnerships as small badges, gotech.AI frames them as market signals. They show how Go Tech intersects with media, e-commerce growth, and live audience engagement.
          </p>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-[0_28px_100px_rgba(0,0,0,0.3)]">
            <img src={assetUrls.partnerships} alt="Abstract commerce partnerships visual" className="w-full rounded-[1.5rem] object-cover" />
          </div>
        </div>

        <div className="grid gap-5 lg:pt-12">
          {partnerships.map((partnership, index) => {
            const Icon = icons[index];

            return (
              <article
                key={partnership.name}
                className="rounded-[1.95rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-7 shadow-[0_24px_100px_rgba(0,0,0,0.22)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="rounded-full border border-white/10 bg-white/5 p-3 text-[var(--signal-amber)]">
                    <Icon className="size-5" />
                  </div>
                  <span className="rounded-full border border-white/10 px-4 py-1.5 text-xs uppercase tracking-[0.24em] text-white/46">
                    {partnership.category}
                  </span>
                </div>
                <h2 className="mt-8 font-display text-3xl font-semibold text-white">{partnership.name}</h2>
                <p className="mt-4 text-sm leading-7 text-white/64 sm:text-base">{partnership.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="container grid gap-6 py-14 lg:grid-cols-3 lg:py-20">
          {[
            {
              title: "GrabTV and media-linked commerce",
              copy: "This partnership thread allows the brand narrative to connect audience attention with interactive commercial outcomes, rather than treating media as separate from growth.",
            },
            {
              title: "OmniRocket and e-commerce enablement",
              copy: "This supports Go Tech's relevance to storefront performance, digital seller growth, and systems that improve how commerce operators execute.",
            },
            {
              title: "Reveting and live-stream engagement",
              copy: "This expands the site story into live audience environments where visibility, interaction, and conversion can happen in the same motion.",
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
            <p className="font-display text-xs uppercase tracking-[0.34em] text-white/52">Market fit</p>
            <h2 className="max-w-3xl font-display text-4xl font-semibold text-white sm:text-5xl">
              Partnerships matter when they sharpen strategic context, not when they just decorate the page.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-white/66">
              gotech.AI uses partnerships to help visitors quickly understand where Go Tech is positioned to create value in commerce, media, and operational growth systems.
            </p>
          </div>
          <Button asChild className="h-14 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground shadow-[0_18px_40px_rgba(255,176,82,0.22)]">
            <Link href="/contact">
              Discuss partnership-aligned work
              <ArrowUpRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
