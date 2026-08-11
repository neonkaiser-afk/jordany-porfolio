type SectionHeadingProps = {
  tag: string;
  title: string;
  desc?: string;
};

export function SectionHeading({ tag, title, desc }: SectionHeadingProps) {
  return (
    <div className="reveal mx-auto mb-14 max-w-2xl text-center">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">{tag}</p>
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {desc && <p className="mt-4 text-muted-foreground">{desc}</p>}
    </div>
  );
}
