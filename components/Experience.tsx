import { experience } from "@/data/portfolio";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" index="03" title="Experience">
      <ol className="relative space-y-12 border-l border-line pl-8 md:pl-12">
        {experience.map((job) => (
          <li key={job.company} className="reveal relative">
            <span
              className={`absolute -left-[37px] top-1.5 h-3 w-3 rounded-full ring-4 ring-ink md:-left-[53px] ${
                job.current ? "bg-brand" : "bg-line"
              }`}
            />
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
              <h3 className="text-xl font-semibold">
                {job.role} <span className="text-brand">@ {job.company}</span>
              </h3>
              <p className="shrink-0 font-mono text-sm text-muted">{job.period}</p>
            </div>
            <ul className="mt-4 space-y-2.5">
              {job.points.map((pt) => (
                <li key={pt} className="flex gap-3 leading-relaxed text-muted">
                  <span className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-brand/70" />
                  {pt}
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-2">
              {job.stack.map((s) => (
                <li key={s} className="font-mono text-xs text-slate-500">
                  #{s.toLowerCase().replace(/[^a-z0-9]/g, "")}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
