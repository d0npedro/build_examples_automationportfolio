import { ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative scroll-mt-20 border-b border-line"
    >
      <div className="mx-auto grid max-w-site gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-12 lg:py-28">
        <div className="stagger-in lg:col-span-7">
          <p className="folio">01 // intro</p>
          <h1 className="display mt-5 text-5xl text-ink sm:text-6xl lg:text-7xl">
            Quiet systems
            <br />
            for loud
            <br />
            <span className="text-forest">
              businesses
              <span className="cursor-blink" aria-hidden="true" />
            </span>
          </h1>
          <p className="mt-6 max-w-prose text-base text-muted sm:text-lg">
            I design production n8n workflows for operators across DACH —
            invoicing, CRM, support, and the unglamorous glue that actually
            keeps running.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#work">
                View selected work
                <ArrowDownRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="#contact">Start a brief</a>
            </Button>
          </div>
          <p className="mt-8 font-mono text-xs tracking-wide text-subtle">
            {site.location} · {site.role} · {site.availability}
          </p>
        </div>

        <div className="lg:col-span-5">
          <figure className="overflow-hidden rounded-xl bg-surface shadow-[var(--shadow-border)]">
            <img
              src="/studio.jpg"
              alt="A Cologne studio desk with dual monitors showing abstract workflow diagrams"
              className="aspect-photo h-auto w-full object-cover outline outline-1 -outline-offset-1 outline-ink/10 lg:aspect-portrait"
            />
            <figcaption className="flex items-center justify-between px-4 py-3">
              <span className="folio">Studio, Cologne</span>
              <span className="folio">Fig. 01</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
