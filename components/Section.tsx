type Props = {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
  className?: string;
};

export default function Section({ id, index, title, children, className = "" }: Props) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-6 py-24 md:py-32 ${className}`}>
      <div className="reveal mb-12 flex items-center gap-4">
        <span className="font-mono text-sm text-brand">{index}.</span>
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
        <span className="h-px flex-1 bg-line" />
      </div>
      {children}
    </section>
  );
}
