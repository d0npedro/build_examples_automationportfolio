import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Check } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { briefTypes, site, type BriefType } from "@/lib/content";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().trim().min(2, "A name, please."),
  email: z.email("That email doesn’t look right."),
  company: z.string().trim().optional(),
  type: z.enum(briefTypes),
  message: z.string().trim().min(12, "A little more context helps."),
  honey: z.string().max(0),
});

type FieldErrors = Partial<Record<"name" | "email" | "message" | "type", string>>;

const STORAGE_KEY = "ph-briefs";

export function ContactForm() {
  const [mounted, setMounted] = useState(false);
  const [type, setType] = useState<BriefType>("New system");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="min-h-96 rounded-xl bg-surface p-6 shadow-[var(--shadow-border)] sm:p-8"
        aria-hidden="true"
      />
    );
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const parsed = schema.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      company: data.get("company") || undefined,
      type,
      message: data.get("message"),
      honey: data.get("company_website") ?? "",
    });

    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "message" || key === "type") {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }

    setErrors({});
    const briefs = readBriefs();
    briefs.push({ ...parsed.data, at: new Date().toISOString() });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(briefs));
    } catch {
      // Storage can be full or blocked; the success state still stands.
    }
    setSent(true);
    form.reset();
    setType("New system");
  }

  if (sent) {
    return (
      <div className="rounded-xl bg-surface p-8 shadow-[var(--shadow-border)] sm:p-10">
        <div className="flex size-11 items-center justify-center rounded-md bg-forest text-forest-fg">
          <Check className="size-5" />
        </div>
        <h3 className="display mt-5 text-3xl text-ink">Brief received.</h3>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted">
          I’ll reply within two working days. If it’s urgent, mention it in
          the follow-up at {site.email}.
        </p>
        <Button
          type="button"
          variant="secondary"
          className="mt-6"
          onClick={() => setSent(false)}
        >
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl bg-surface p-6 shadow-[var(--shadow-border)] sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name} htmlFor="name">
          <Input id="name" name="name" autoComplete="name" required />
        </Field>
        <Field label="Email" error={errors.email} htmlFor="email">
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Company" htmlFor="company">
          <Input id="company" name="company" autoComplete="organization" />
        </Field>
      </div>

      <div
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        aria-hidden="true"
      >
        <input
          type="text"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <fieldset className="mt-5">
        <legend className="folio mb-3 text-muted">What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {briefTypes.map((item) => {
            const active = type === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setType(item)}
                className={cn(
                  "h-11 rounded-full px-4 font-sans text-sm font-medium transition-[background-color,color,box-shadow] duration-150",
                  active
                    ? "bg-forest text-forest-fg"
                    : "text-muted shadow-[var(--shadow-border)] hover:text-ink",
                )}
              >
                {item}
              </button>
            );
          })}
        </div>
        {errors.type ? (
          <p className="mt-2 text-xs text-muted">{errors.type}</p>
        ) : null}
      </fieldset>

      <div className="mt-5">
        <Field label="The brief" error={errors.message} htmlFor="message">
          <Textarea
            id="message"
            name="message"
            required
            placeholder="What should run on its own? Which tools are already in the room?"
          />
        </Field>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-subtle">
          Stored on this device only. No mailing list.
        </p>
        <Button type="submit" size="lg">
          Send the brief
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error ? <p className="mt-2 text-xs text-muted">{error}</p> : null}
    </div>
  );
}

function readBriefs(): unknown[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
