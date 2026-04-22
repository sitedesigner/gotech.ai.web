import { ArrowUpRight, BadgeCheck, BriefcaseBusiness, BrainCircuit } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/SiteLayout";

/**
 * Design philosophy: Executive Signal Architecture.
 * The About page should feel credible, founder-led, and strategically calm.
 * Avoid startup cliches and keep the focus on execution-minded leadership.
 */
export default function About() {
  return (
    <SiteLayout>
      <section className="container grid gap-12 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
        <div className="space-y-6">
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
            About
          </p>
          <h1 className="max-w-xl font-display text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            Go Tech is positioned around practical AI adoption, not abstract technology theater.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-white/66 sm:text-lg">
            gotech.AI is the focused executive-facing layer for Go Technology Solutions. It exists to help operators, sales leaders, and growth-minded teams quickly understand how AI, automation, and custom systems can create measurable leverage.
          </p>
        </div>

        <div className="rounded-[2.2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.3)] sm:p-10">
          <p className="font-display text-sm uppercase tracking-[0.3em] text-white/42">Brand context</p>
          <div className="mt-8 space-y-6 text-sm leading-8 text-white/66 sm:text-base">
            <p>
              The broader Go Technology Solutions brand already reflects practical capability across automation, enterprise applications, custom development, mobile experiences, and commerce-oriented systems. This site translates those capabilities into a sharper AI-forward narrative.
            </p>
            <p>
              Public founder context supports a positioning rooted in business analytics, applied systems thinking, and technology leadership grounded in real operating environments. That makes a more strategic and executive-friendly brand story possible.
            </p>
            <p>
              The result is a website that communicates confidence without hype and capability without unnecessary technical noise.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="container grid gap-6 py-14 lg:grid-cols-3 lg:py-20">
          {[
            {
              icon: BrainCircuit,
              title: "Applied intelligence",
              copy: "The emphasis is on where AI can improve operating leverage, signal quality, and decision speed in actual business contexts.",
            },
            {
              icon: BriefcaseBusiness,
              title: "Business-led technology",
              copy: "The website is structured for decision-makers first, using concise language that prioritizes outcomes over jargon.",
            },
            {
              icon: BadgeCheck,
              title: "Credibility through clarity",
              copy: "The visual system is sleek and premium, but the real trust signal is that the narrative is specific, focused, and easy to evaluate.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-[1.8rem] border border-white/10 bg-white/[0.03] p-7">
                <div className="rounded-full border border-white/10 bg-white/5 p-3 text-[var(--signal-amber)] w-fit">
                  <Icon className="size-5" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-semibold text-white">{item.title}</h2>
                <p className="mt-4 text-sm leading-7 text-white/62 sm:text-base">{item.copy}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container py-16 lg:py-24">
        <div className="grid gap-8 rounded-[2.3rem] border border-[rgba(255,184,77,0.16)] bg-[radial-gradient(circle_at_top_left,_rgba(255,184,77,0.14),_rgba(7,10,15,0.92)_50%)] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.3)] lg:grid-cols-[1fr_auto] lg:items-end sm:p-10">
          <div className="space-y-5">
            <p className="font-display text-xs uppercase tracking-[0.34em] text-white/52">Conversation over complexity</p>
            <h2 className="max-w-3xl font-display text-4xl font-semibold text-white sm:text-5xl">
              The fastest way to evaluate fit is still a direct conversation about the business problem.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-white/66">
              If your team is thinking about AI operations, commerce systems, or workflow redesign, Go Tech can help clarify what matters first.
            </p>
          </div>
          <Button asChild className="h-14 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground shadow-[0_18px_40px_rgba(255,176,82,0.22)]">
            <Link href="/contact">
              Start the conversation
              <ArrowUpRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
