import { skillGroups } from "@/lib/content";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto max-w-site px-5 py-16 sm:px-8 sm:py-24">
        <p className="folio">04 // skills</p>
        <h2 className="display mt-4 max-w-xl text-4xl text-ink sm:text-5xl">
          The stack behind the quiet.
        </h2>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl bg-surface p-6 shadow-[var(--shadow-border)] sm:p-7"
            >
              <h3 className="folio text-muted">{group.title}</h3>
              <ul className="mt-5 divide-y divide-line">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex h-12 items-center font-sans text-sm text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
