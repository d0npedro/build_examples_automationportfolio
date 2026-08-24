import { site } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto grid max-w-site gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="folio">03 // about</p>
          <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
            A studio for the work that should never need a hero.
          </h2>
        </div>
        <div className="lg:col-span-7">
          <div className="max-w-prose space-y-5 text-base leading-relaxed text-muted">
            <p>
              {site.name} builds n8n systems for operators who are done
              babysitting spreadsheets and glue-code. The brief is almost
              always the same: take the process everyone already knows, make
              it reliable, and leave a runbook a colleague can actually use.
            </p>
            <p>
              Based in {site.location}. Work happens in German and English —
              DATEV and lexoffice as comfortably as HubSpot and Stripe. The
              preference is fewer workflows, stronger contracts, and alerts
              that mean something.
            </p>
            <p>
              Background in music, tooling, and the unglamorous side of
              shipping. Automation is the craft now: production systems, not
              demo canvases.
            </p>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
            <Stat label="Focus" value="n8n" />
            <Stat label="Base" value="Köln" />
            <Stat label="Languages" value="DE / EN" />
          </dl>
        </div>

        <figure className="overflow-hidden rounded-xl bg-surface shadow-[var(--shadow-border)] lg:col-span-12">
          <img
            src="/diagrams.jpg"
            alt="Hand-drawn workflow diagrams in forest-green ink on cream paper"
            className="aspect-folio h-auto w-full object-cover outline outline-1 -outline-offset-1 outline-ink/10"
          />
          <figcaption className="flex items-center justify-between px-4 py-3">
            <span className="folio">Process drawings</span>
            <span className="folio">Fig. 02</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="folio">{label}</dt>
      <dd className="display mt-2 text-3xl text-ink">{value}</dd>
    </div>
  );
}
