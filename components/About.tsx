import { profile } from "@/data/portfolio";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" index="01" title="About me">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {profile.summary.map((p, i) => (
            <p key={i} className="reveal">
              {p}
            </p>
          ))}
        </div>
        <div className="reveal grid grid-cols-3 gap-3 self-start md:grid-cols-1">
          {profile.stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-line bg-panel p-5">
              <p className="text-3xl font-semibold text-fg md:text-4xl">{s.value}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
