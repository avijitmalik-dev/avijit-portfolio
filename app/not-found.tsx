import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-mono text-brand">404</p>
      <h1 className="text-3xl font-semibold">This route doesn&apos;t exist.</h1>
      <Link href="/" className="font-mono text-sm text-muted underline-offset-4 hover:text-fg hover:underline">
        cd ~/home
      </Link>
    </main>
  );
}
