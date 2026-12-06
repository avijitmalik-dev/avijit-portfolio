import { profile } from "@/data/portfolio";
import Section from "./Section";
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from "./Icons";

export default function Contact() {
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
    { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, Icon: PhoneIcon },
    { label: "LinkedIn", value: "avijit-malik", href: profile.linkedin, Icon: LinkedInIcon },
    { label: "GitHub", value: "avijitmalik-dev", href: profile.github, Icon: GitHubIcon },
  ];

  return (
    <Section id="contact" index="06" title="Get in touch">
      <div className="reveal relative overflow-hidden rounded-2xl border border-line bg-panel p-8 md:p-14">
        <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-brand/10 blur-[100px]" />
        <div className="relative grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <h3 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Let&apos;s build something <span className="text-brand">together.</span>
            </h3>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
              I&apos;m open to full-time roles and freelance projects. Whether it&apos;s a SaaS product, an API or a real-time
              app, my inbox is open.
            </p>
            <a
              href={`mailto:${profile.email}?subject=Hello%20Avijit`}
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              <MailIcon className="h-4 w-4" /> Say hello
            </a>
          </div>
          <ul className="space-y-3">
            {links.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-line bg-ink/60 p-4 transition-colors hover:border-brand/40"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-panel text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-xs uppercase tracking-wider text-muted">{label}</span>
                    <span className="block truncate text-sm text-fg">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
