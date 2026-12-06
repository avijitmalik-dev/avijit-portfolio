import { skills } from "@/data/portfolio";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" index="02" title="Tech stack">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <div
            key={group.category}
            className="reveal group rounded-xl border border-line bg-panel p-6 transition-colors hover:border-brand/40"
          >
            <h3 className="mb-4 font-mono text-sm text-brand">{group.category}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-md border border-line bg-ink px-2.5 py-1 text-sm text-slate-700">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
