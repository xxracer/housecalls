export function SectionHeading({
  index,
  label,
  title,
  intro,
  dark = false,
  centered = false,
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
  dark?: boolean;
  centered?: boolean;
}) {
  return (
    <div className={centered ? 'mb-10 space-y-3 text-center' : 'mb-10 grid gap-5 md:grid-cols-12 md:gap-8'}>
      <div className={centered ? '' : 'md:col-span-3'}>
        <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-primary">
          {index} — {label}
        </p>
      </div>
      <div className={centered ? '' : 'md:col-span-9'}>
        <h2 className={`font-headline text-4xl font-semibold leading-[0.98] tracking-[-0.03em] md:text-6xl ${dark ? 'text-background' : 'text-foreground'}`}>
          {title}
        </h2>
        {intro ? (
          <p className={`mt-4 max-w-2xl text-base leading-7 md:text-lg ${centered ? 'mx-auto' : ''} ${dark ? 'text-background/70' : 'text-muted-foreground'}`}>
            {intro}
          </p>
        ) : null}
      </div>
    </div>
  );
}
