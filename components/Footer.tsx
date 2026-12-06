import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 font-mono text-xs text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          Built with <span className="text-fg">Next.js</span> &amp; <span className="text-fg">Tailwind CSS</span>
        </p>
      </div>
    </footer>
  );
}
