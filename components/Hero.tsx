import { profile } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-brand/10 blur-[120px]" />

      <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 pb-16 pt-28 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="reveal mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-3 py-1 font-mono text-xs text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            Open to new opportunities
          </p>

          <h1 className="reveal text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            {profile.name}
            <span className="caret text-brand">_</span>
          </h1>
          <p className="reveal mt-4 font-mono text-lg text-brand md:text-xl">{profile.role}</p>
          <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</p>

          <div className="reveal mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-brand px-6 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-fg/40"
            >
              Get in touch
            </a>
            <div className="ml-1 flex items-center gap-1">
              {[
                { href: profile.github, label: "GitHub", Icon: GitHubIcon },
                { href: profile.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
                { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="rounded-md p-2.5 text-muted transition-colors hover:text-fg"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Terminal card */}
        <div className="reveal hidden lg:block">
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0f1117] shadow-2xl shadow-slate-900/20">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-slate-400">developer.ts</span>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-7 text-[#e7e9f0]">
              <code>
                <span className="text-[#c792ea]">const</span> <span className="text-[#82aaff]">developer</span> = {"{"}
                {"\n"}  name: <span className="text-[#c3e88d]">&quot;{profile.name}&quot;</span>,
                {"\n"}  role: <span className="text-[#c3e88d]">&quot;{profile.role}&quot;</span>,
                {"\n"}  experience: <span className="text-[#f78c6c]">&quot;3+ years&quot;</span>,
                {"\n"}  frontend: [<span className="text-[#c3e88d]">&quot;React&quot;</span>, <span className="text-[#c3e88d]">&quot;Next.js&quot;</span>],
                {"\n"}  backend: [<span className="text-[#c3e88d]">&quot;NestJS&quot;</span>, <span className="text-[#c3e88d]">&quot;Express&quot;</span>],
                {"\n"}  data: [<span className="text-[#c3e88d]">&quot;PostgreSQL&quot;</span>, <span className="text-[#c3e88d]">&quot;Redis&quot;</span>],
                {"\n"}  infra: [<span className="text-[#c3e88d]">&quot;Docker&quot;</span>, <span className="text-[#c3e88d]">&quot;RabbitMQ&quot;</span>],
                {"\n"}  available: <span className="text-[#ff9cac]">true</span>,
                {"\n"}{"}"};
                {"\n"}
                {"\n"}<span className="text-slate-500">{"// "}ship it 🚀</span>
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
