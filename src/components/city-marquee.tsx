import { cities } from '@/lib/cities';

export function CityMarquee() {
  const doubled = [...cities, ...cities];

  return (
    <div className="relative w-full overflow-hidden border-y bg-background/70 py-2.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap px-4">
        {doubled.map((city, index) => (
          <span
            key={`${city.slug}-${index}`}
            className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground"
          >
            <span className="h-1 w-1 rounded-full bg-primary" aria-hidden="true" />
            {city.name}
          </span>
        ))}
      </div>
    </div>
  );
}
