import { education } from "@/data/portfolio";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education" index="05" title="Education">
      <div className="grid gap-4 md:grid-cols-2">
        {education.map((e) => (
          <div key={e.degree} className="reveal flex items-start justify-between gap-6 rounded-xl border border-line bg-panel p-6">
            <div>
              <h3 className="text-lg font-semibold">{e.degree}</h3>
              <p className="mt-1 text-muted">{e.school}</p>
            </div>
            <span className="shrink-0 rounded-md border border-line px-2.5 py-1 font-mono text-sm text-brand">{e.year}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
