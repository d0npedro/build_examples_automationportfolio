import { useMemo, useState } from "react";
import { NodeCanvas } from "@/components/node-canvas";
import {
  categories,
  projects,
  type Category,
  type Project,
} from "@/lib/content";
import { cn } from "@/lib/utils";

type Filter = "All" | Category;

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );

  return (
    <section id="work" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto max-w-site px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="folio">02 — Selected work</p>
            <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
              Systems in production
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted">
            Hover a card for the short version. Filter by the kind of problem,
            not the tool.
          </p>
        </div>

        <div
          className="mt-10 flex gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Project categories"
        >
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={cn(
                  "h-11 shrink-0 rounded-full px-4 font-sans text-sm font-medium transition-[background-color,color,box-shadow] duration-150 ease-out",
                  active
                    ? "bg-ink text-paper"
                    : "text-muted shadow-[var(--shadow-border)] hover:text-ink",
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <p className="mt-6 font-mono text-xs tabular-nums tracking-wide text-subtle">
          {visible.length} {visible.length === 1 ? "system" : "systems"}
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={Boolean(project.featured) && filter === "All"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  featured,
}: {
  project: Project;
  featured: boolean;
}) {
  return (
    <article
      className={cn(
        "group overflow-hidden rounded-xl bg-surface shadow-[var(--shadow-border)] transition-[box-shadow] duration-150 ease-out hover:shadow-[var(--shadow-border-hover)]",
        featured && "sm:col-span-2",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-forest text-forest-fg",
          featured ? "aspect-folio sm:aspect-wide" : "aspect-photo",
        )}
      >
        <NodeCanvas
          variant={project.variant}
          className="h-full w-full scale-110 opacity-90 transition-transform duration-500 ease-out group-hover:scale-100"
        />
        <div className="absolute inset-0 flex items-end bg-ink/0 p-5 opacity-0 transition-[opacity,background-color] duration-200 ease-out group-hover:bg-ink/75 group-hover:opacity-100 group-focus-within:bg-ink/75 group-focus-within:opacity-100 max-md:hidden">
          <p className="max-w-md font-sans text-sm leading-relaxed text-paper">
            {project.hover}
          </p>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="folio">{project.category}</span>
          <span className="folio tabular-nums">{project.year}</span>
        </div>
        <h3 className="display mt-3 text-2xl text-ink sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-muted">{project.summary}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted md:hidden">
          {project.hover}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-full px-2.5 py-1 font-mono text-xs text-muted shadow-[var(--shadow-border)]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
