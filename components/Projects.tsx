import { projects } from "@/data/portfolio";
import Section from "./Section";
import { ArrowIcon, GitHubIcon } from "./Icons";

export default function Projects() {
  return (
    <Section id="projects" index="04" title="Featured projects">
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.title}
            className="reveal group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-panel p-7 transition-all duration-300 hover:-translate-y-1 hover:border-fg/20"
          >
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${p.accent}`} />
            <div
              className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${p.accent} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20`}
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="mt-1 font-mono text-xs text-muted">{p.subtitle}</p>
              </div>
              <div className="flex gap-1">
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} source`} className="p-1.5 text-muted hover:text-fg">
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} live`} className="p-1.5 text-muted hover:text-fg">
                    <ArrowIcon className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            <p className="mt-5 leading-relaxed text-muted">{p.description}</p>

            <ul className="mt-5 space-y-2">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm text-slate-700">
                  <span className="text-brand">▹</span>
                  {h}
                </li>
              ))}
            </ul>

            <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-1.5 pt-7">
              {p.stack.map((s) => (
                <li key={s} className="font-mono text-xs text-slate-500">
                  {s}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
