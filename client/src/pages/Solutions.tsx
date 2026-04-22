import { ArrowUpRight, Layers3, LineChart, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/SiteLayout";
import { assetUrls, solutionCards } from "@/lib/siteContent";

/**
 * Design philosophy: Executive Signal Architecture.
 * This page should read like a strategic capability map rather than a service brochure.
 * Emphasize outcomes, confidence, and implementation fit.
 */
export default function Solutions() {
  const icons = [Sparkles, ShieldCheck, LineChart, Layers3];

  return (
    <SiteLayout>
      <section className="container grid gap-12 py-16 lg:grid-cols-[0.92fr_1.08fr] lg:py-24">
        <div className="space-y-6">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
            Solutions
          </p>
          <h1 className="max-w-xl font-display text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            Systems built around the way your business actually moves.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-white/66 sm:text-lg">
            Go Tech combines workflow automation, AI-enabled process design, custom platforms, and commerce infrastructure into operating systems built for real teams. The goal is not more tooling. The goal is more leverage.
          </p>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-[0_28px_100px_rgba(0,0,0,0.3)]">
            <img src={assetUrls.automation} alt="Abstract AI workflow automation visual" className="w-full rounded-[1.5rem] object-cover" />
          </div>
        </div>

        <div className="grid gap-5 lg:pt-14">
          {solutionCards.map((card, index) => {
            const Icon = icons[index];

            return (
              <article
                key={card.title}
                className="rounded-[1.9rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-7 shadow-[0_24px_100px_rgba(0,0,0,0.22)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs uppercase tracking-[0.3em] text-white/38">{card.eyebrow}</span>
                  <div className="rounded-full border border-white/10 bg-white/5 p-3 text-[var(--signal-amber)]">
                    <Icon className="size-5" />
                  </div>
                </div>
                <h2 className="mt-8 font-display text-3xl font-semibold text-white">{card.title}</h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/64 sm:text-base">{card.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="container grid gap-6 py-14 lg:grid-cols-3 lg:py-20">
          {[
            {
              title: "Automation and workflow intelligence",
              copy: "Ideal when teams are losing time in follow-up, handoffs, or repetitive operational tasks that should already be systematized.",
            },
            {
              title: "Commerce and digital selling systems",
              copy: "Relevant when revenue depends on better storefront experiences, stronger buyer journeys, and more coordinated sales infrastructure.",
            },
            {
              title: "Custom digital platforms",
              copy: "Best for organizations whose processes are too specific or too valuable to be forced into generic off-the-shelf software.",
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
            <p className="font-display text-xs uppercase tracking-[0.34em] text-white/52">Next step</p>
            <h2 className="max-w-3xl font-display text-4xl font-semibold text-white sm:text-5xl">
              If the opportunity is real, the implementation path should become clearer in the first conversation.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-white/66">
              Start with the business problem, the operating constraint, or the revenue goal. We can map the technology path from there.
            </p>
          </div>
          <Button asChild className="h-14 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground shadow-[0_18px_40px_rgba(255,176,82,0.22)]">
            <Link href="/contact">
              Talk with Go Tech
              <ArrowUpRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
