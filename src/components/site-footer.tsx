import { ArrowUpRight } from "lucide-react";
import { nav, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-site px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-8 border-b border-paper/15 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="folio text-paper/50">Next</p>
            <p className="display mt-3 max-w-xl text-4xl text-paper sm:text-5xl">
              Let’s build the system that doesn’t need you at 11pm.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-paper px-6 font-sans text-sm font-medium text-ink transition-transform duration-150 ease-out active:scale-[0.96]"
          >
            Start a brief
            <ArrowUpRight className="size-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="display text-2xl">{site.mark}</p>
            <p className="mt-2 text-sm text-paper/60">
              {site.name}
              <br />
              {site.role}
            </p>
          </div>
          <div>
            <p className="folio text-paper/50">Index</p>
            <ul className="mt-3 space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-paper/80 transition-colors duration-150 hover:text-paper"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="folio text-paper/50">Elsewhere</p>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href={site.github}
                  className="inline-flex items-center gap-1 text-sm text-paper/80 hover:text-paper"
                >
                  GitHub
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={site.x}
                  className="inline-flex items-center gap-1 text-sm text-paper/80 hover:text-paper"
                >
                  X
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="folio text-paper/50">Colophon</p>
            <p className="mt-3 text-sm leading-relaxed text-paper/70">
              {site.location}. Production n8n, not demo canvases.
              <br />
              {site.availability}.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-paper/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs tracking-wide text-paper/45">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs tracking-wide text-paper/45">
            Built as a working sample of systems taste.
          </p>
        </div>
      </div>
    </footer>
  );
}
