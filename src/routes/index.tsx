import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/about";
import { ContactForm } from "@/components/contact-form";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Skills } from "@/components/skills";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:text-forest-fg"
      >
        Skip to work
      </a>
      <div className="grain" aria-hidden="true" />
      <SiteHeader />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <section id="contact" className="scroll-mt-20">
          <div className="mx-auto grid max-w-site gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="folio">05 // contact</p>
              <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
                Send a brief. I’ll answer like a person.
              </h2>
              <p className="mt-5 max-w-prose text-base leading-relaxed text-muted">
                New systems, rescues, retainers, or a workshop for the team.
                Two slots open for autumn. No decks, no discovery theatre.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
