import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Layers3,
  LineChart,
  RadioTower,
  ShieldCheck,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/SiteLayout";
import {
  assetUrls,
  audiences,
  contactDetails,
  faqs,
  featuredServices,
  partnerships,
  pricingTiers,
  seoIndustries,
  solutionCards,
  trustStats,
} from "@/lib/siteContent";

/**
 * Design philosophy: Executive Signal Architecture.
 * The homepage should feel asymmetrical, high-contrast, and decision-ready.
 * Visual hierarchy, proof signals, and restrained motion matter more than decorative density.
 */
export default function Home() {
  return (
    <SiteLayout>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(circle_at_top_left,_rgba(255,183,77,0.18),_transparent_38%),radial-gradient(circle_at_80%_10%,_rgba(106,171,255,0.14),_transparent_30%)]" />

        <section className="container relative grid gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10 space-y-9"
          >
            <Badge className="rounded-full border border-[rgba(255,184,77,0.25)] bg-[rgba(255,184,77,0.08)] px-4 py-2 font-display text-[0.7rem] uppercase tracking-[0.28em] text-[var(--signal-amber)] hover:bg-[rgba(255,184,77,0.14)]">
              AI operations for revenue and commerce
            </Badge>

            <div className="space-y-6">
              <p className="max-w-md font-display text-xs uppercase tracking-[0.34em] text-white/50 sm:text-sm">
                Executive discovery layer for Go Technology Solutions
              </p>
              <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
                AI systems that move <span className="text-[var(--signal-amber)]">revenue</span>,
                <br className="hidden sm:block" /> commerce, and operations forward.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
                Go Tech helps businesses deploy practical AI, workflow automation, custom digital systems, revenue-ready websites, and media operations that reduce friction, support faster decisions, and create operating leverage where it matters.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild className="h-14 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground shadow-[0_18px_40px_rgba(255,176,82,0.22)] transition-all hover:-translate-y-0.5 hover:shadow-[0_24px_50px_rgba(255,176,82,0.28)]">
                <Link href="/contact">
                  {contactDetails.headline}
                  <ArrowUpRight className="ml-2 size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-14 rounded-full border-white/14 bg-white/5 px-7 text-sm text-white/90 backdrop-blur-sm hover:bg-white/10 hover:text-white">
                <Link href="/pricing">See pricing options</Link>
              </Button>
            </div>

            <div className="grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2 xl:grid-cols-4">
              {trustStats.map((stat) => (
                <div key={stat.value} className="rounded-[1.75rem] border border-white/8 bg-white/[0.03] p-5 shadow-[0_18px_70px_rgba(0,0,0,0.22)]">
                  <p className="font-display text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-2 text-sm leading-6 text-white/56">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.12 }}
            className="relative flex min-h-[28rem] items-end"
          >
            <div className="absolute inset-0 rounded-[2.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.01))] shadow-[0_30px_120px_rgba(0,0,0,0.4)]" />
            <img
              src={assetUrls.hero}
              alt="Abstract executive AI operations command environment"
              className="relative z-10 h-full w-full rounded-[2.5rem] object-cover object-right shadow-[0_40px_120px_rgba(0,0,0,0.42)]"
            />
            <div className="absolute -bottom-6 left-6 z-20 max-w-xs rounded-[1.75rem] border border-white/10 bg-[rgba(6,10,15,0.76)] p-5 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.42)]">
              <p className="font-display text-xs uppercase tracking-[0.28em] text-[var(--signal-amber)]">Signal focus</p>
              <p className="mt-3 text-sm leading-7 text-white/70">
                Built to communicate AI capability with executive clarity rather than technical clutter.
              </p>
            </div>
          </motion.div>
        </section>

        <section className="container grid gap-8 py-14 lg:grid-cols-[0.84fr_1.16fr] lg:py-24">
          <div className="space-y-6">
            <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
              Core solutions
            </p>
            <h2 className="max-w-lg font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              Built from real software capability, reframed for applied AI execution.
            </h2>
            <p className="max-w-lg text-base leading-8 text-white/65">
              The current Go Tech offering already includes automation, custom platforms, enterprise systems, marketplace work, mobile solutions, and now two clear packaged offers built for go-to-market execution.
            </p>
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-[0_28px_100px_rgba(0,0,0,0.3)]">
              <img
                src={assetUrls.automation}
                alt="Abstract automation and orchestration interface"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 md:pt-14">
            {solutionCards.map((card, index) => {
              const icons = [Sparkles, ShieldCheck, LineChart, Layers3, WandSparkles, RadioTower];
              const Icon = icons[index % icons.length];
              return (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="group rounded-[1.9rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-7 shadow-[0_24px_100px_rgba(0,0,0,0.2)] transition-all hover:-translate-y-1 hover:border-[rgba(255,184,77,0.28)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs uppercase tracking-[0.3em] text-white/36">{card.eyebrow}</span>
                    <div className="rounded-full border border-white/10 bg-white/5 p-3 text-[var(--signal-amber)]">
                      <Icon className="size-5" />
                    </div>
                  </div>
                  <h3 className="mt-10 font-display text-2xl font-semibold tracking-[-0.02em] text-white">
                    {card.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/62 sm:text-base">{card.description}</p>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="border-y border-white/10 bg-white/[0.02]">
          <div className="container py-14 lg:py-24">
            <div className="grid gap-6 lg:grid-cols-2">
              {featuredServices.map((service, index) => (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-8 shadow-[0_24px_90px_rgba(0,0,0,0.22)]"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
                      Featured offer {service.eyebrow}
                    </p>
                    <span className="rounded-full border border-white/10 px-4 py-1.5 text-xs uppercase tracking-[0.24em] text-white/46">
                      {service.price}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-3 text-sm uppercase tracking-[0.18em] text-white/46">{service.tagline}</p>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-white/64">{service.shortDescription}</p>
                  <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm leading-7 text-white/50">{service.alternatePrice}</p>
                    <Button asChild variant="outline" className="rounded-full border-white/14 bg-white/4 px-6 text-white/88 hover:bg-white/10 hover:text-white">
                      <Link href={service.ctaHref}>
                        {service.ctaLabel}
                        <ChevronRight className="ml-2 size-4" />
                      </Link>
                    </Button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-white/[0.02]">
          <div className="container grid gap-14 py-14 lg:grid-cols-[0.88fr_1.12fr] lg:py-24">
            <div className="space-y-6">
              <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
                Who this is for
              </p>
              <h2 className="max-w-lg font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
                Decision-oriented for the people carrying growth, operations, and execution pressure.
              </h2>
              <p className="max-w-lg text-base leading-8 text-white/64">
                Borrowing the clarity of the reference site, the page speaks directly to business roles instead of leaving visitors to decode technical categories on their own.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {audiences.map((audience, index) => (
                <div
                  key={audience.title}
                  className={`rounded-[1.85rem] border border-white/10 p-7 shadow-[0_18px_70px_rgba(0,0,0,0.16)] ${
                    index % 2 === 0 ? "bg-[rgba(255,255,255,0.03)]" : "bg-[rgba(255,184,77,0.05)]"
                  }`}
                >
                  <p className="font-display text-sm uppercase tracking-[0.26em] text-white/42">Audience</p>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-white">{audience.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/63 sm:text-base">{audience.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container py-14 lg:py-24">
          <div className="grid gap-8 rounded-[2.15rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-8 shadow-[0_28px_100px_rgba(0,0,0,0.28)] sm:p-10">
            <div className="space-y-5">
              <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
                Industry focus
              </p>
              <h2 className="max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
                Built to support both executive operators and local growth-oriented service businesses.
              </h2>
              <p className="max-w-3xl text-base leading-8 text-white/64">
                The Go Technology Solutions search narrative also needs room for local business discovery. This section broadens the site toward service trades, home improvement, and professional practices without diluting the executive AI positioning.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {seoIndustries.map((industry) => (
                <span
                  key={industry}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/68 shadow-[0_8px_30px_rgba(0,0,0,0.16)]"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="container grid gap-10 py-14 lg:grid-cols-[0.92fr_1.08fr] lg:py-24">
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-[0_28px_100px_rgba(0,0,0,0.32)]">
            <img
              src={assetUrls.partnerships}
              alt="Abstract partnerships and commerce acceleration environment"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-8">
            <div className="space-y-5">
              <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
                Strategic partnerships
              </p>
              <h2 className="max-w-xl font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
                Partnerships should explain market relevance, not just name-drop logos.
              </h2>
              <p className="max-w-2xl text-base leading-8 text-white/64">
                The new gotech.AI structure gives Go Tech a better place to frame partnership value in terms of media-enabled commerce, seller performance, and live audience engagement.
              </p>
            </div>

            <div className="space-y-4">
              {partnerships.map((partnership) => (
                <div key={partnership.name} className="rounded-[1.6rem] border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-[rgba(255,184,77,0.28)]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-semibold text-white">{partnership.name}</h3>
                    <span className="rounded-full border border-white/10 px-4 py-1.5 text-xs uppercase tracking-[0.24em] text-white/50">
                      {partnership.category}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-white/62 sm:text-base">{partnership.description}</p>
                </div>
              ))}
            </div>

            <Button asChild variant="outline" className="h-13 rounded-full border-white/14 bg-transparent px-6 text-white/88 hover:bg-white/8 hover:text-white">
              <Link href="/partnerships">
                More information about partnerships
                <ChevronRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </section>

        <section className="relative py-14 lg:py-24">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(255,184,77,0.05),transparent)]" />
          <div className="container relative grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="space-y-6">
              <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
                Pricing preview
              </p>
              <h2 className="max-w-lg font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
                Clear qualification paths for every stage of adoption.
              </h2>
              <p className="max-w-lg text-base leading-8 text-white/64">
                The site includes a dedicated pricing page with strategic tiers plus productized offers for websites and media operations so visitors can move from curiosity to fit assessment without guesswork.
              </p>
              <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-[0_28px_100px_rgba(0,0,0,0.3)]">
                <img
                  src={assetUrls.pricing}
                  alt="Abstract premium pricing decision grid"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="grid gap-5 xl:grid-cols-2 xl:pt-16">
              {pricingTiers.map((tier) => (
                <article
                  key={tier.name}
                  className={`relative rounded-[1.9rem] border p-7 shadow-[0_24px_90px_rgba(0,0,0,0.22)] ${
                    tier.featured
                      ? "border-[rgba(255,184,77,0.28)] bg-[linear-gradient(180deg,rgba(255,184,77,0.14),rgba(255,255,255,0.04))]"
                      : tier.premium
                        ? "border-[rgba(119,180,255,0.28)] bg-[linear-gradient(180deg,rgba(119,180,255,0.14),rgba(255,255,255,0.04))]"
                        : "border-white/10 bg-[rgba(255,255,255,0.03)]"
                  }`}
                >
                  {tier.featured ? (
                    <div className="absolute right-5 top-5 rounded-full border border-[rgba(255,184,77,0.22)] bg-[rgba(255,184,77,0.08)] px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-[var(--signal-amber)]">
                      Core fit
                    </div>
                  ) : null}
                  {tier.premium ? (
                    <div className="absolute right-5 top-5 rounded-full border border-[rgba(119,180,255,0.22)] bg-[rgba(119,180,255,0.08)] px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-[rgb(166,208,255)]">
                      Premium tier
                    </div>
                  ) : null}
                  <p className="font-display text-sm uppercase tracking-[0.28em] text-white/42">{tier.audience}</p>
                  <h3 className="mt-7 font-display text-3xl font-semibold text-white">{tier.name}</h3>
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
          </div>
        </section>

        <section className="container grid gap-10 py-14 lg:grid-cols-[1.02fr_0.98fr] lg:py-24">
          <div className="rounded-[2.3rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.05),rgba(255,255,255,0.01))] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.32)] sm:p-10">
            <p className="font-display text-xs uppercase tracking-[0.34em] text-[var(--signal-amber)]/80">
              FAQ
            </p>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              The site answers the questions serious buyers ask first.
            </h2>
            <Accordion type="single" collapsible className="mt-10 space-y-4">
              {faqs.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`item-${index}`}
                  className="rounded-[1.35rem] border border-white/10 bg-white/[0.03] px-6"
                >
                  <AccordionTrigger className="py-5 text-left font-display text-lg text-white hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-sm leading-7 text-white/64 sm:text-base">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="flex flex-col justify-between gap-8 rounded-[2.3rem] border border-[rgba(255,184,77,0.16)] bg-[radial-gradient(circle_at_top_left,_rgba(255,184,77,0.16),_rgba(7,10,15,0.92)_48%)] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.32)] sm:p-10">
            <div className="space-y-5">
              <div className="inline-flex rounded-full border border-white/12 bg-white/6 p-3 text-[var(--signal-amber)]">
                <RadioTower className="size-5" />
              </div>
              <p className="font-display text-xs uppercase tracking-[0.34em] text-white/52">Closing CTA</p>
              <h2 className="max-w-xl font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
                {contactDetails.headline}
              </h2>
              <p className="max-w-xl text-base leading-8 text-white/68">{contactDetails.supporting}</p>
            </div>

            <div className="space-y-4">
              <Button asChild className="h-14 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground shadow-[0_18px_40px_rgba(255,176,82,0.22)] hover:-translate-y-0.5 hover:shadow-[0_22px_48px_rgba(255,176,82,0.28)]">
                <Link href="/contact">Book a strategic conversation</Link>
              </Button>
              <Button asChild variant="outline" className="h-14 rounded-full border-white/14 bg-white/4 px-7 text-sm text-white/88 hover:bg-white/10 hover:text-white">
                <Link href="/solutions">More information about technology innovation</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
