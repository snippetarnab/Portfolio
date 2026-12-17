import { portfolioData as d } from "@/data/portfolioData";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" title={d.projects.title}>
      <p className="mb-6 leading-relaxed text-muted">{d.projects.intro}</p>
      <div className="grid gap-5 sm:grid-cols-2">
        {d.projects.items.map((p, i) => (
          <article
            key={p.name}
            className="group overflow-hidden rounded-lg border border-line bg-surface"
          >
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${p.name}`}
              className="block overflow-hidden"
            >
              <img
                src={p.image}
                alt={`${p.name} project preview`}
                className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </a>
            <div className="p-4">
              <h3 className="text-base font-semibold tracking-tight">
                {i + 1}. {p.name}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {p.description}
              </p>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-sm text-fg underline decoration-line transition-colors hover:decoration-fg"
              >
                Website
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
