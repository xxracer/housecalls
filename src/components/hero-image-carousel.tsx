'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

type Slide = { src: string; alt: string };

const SLIDES: Slide[] = [
  {
    src: 'https://static.wixstatic.com/media/c5947c_5ede21d3afb945b88f11590de8f8ea3f~mv2.png',
    alt: 'Noble Health clinician caring for a patient at home in Houston',
  },
  {
    src: 'https://static.wixstatic.com/media/c5947c_5b3c0dd744d14d74897081c0eb531bc0~mv2.jpg',
    alt: 'Testosterone therapy consultation with a Houston clinician',
  },
  {
    src: 'https://static.wixstatic.com/media/c5947c_53c3152322484aba8c3a8e312a5b0488~mv2.jpg',
    alt: 'IV therapy administered by a clinician at Noble Health',
  },
  {
    src: 'https://static.wixstatic.com/media/c5947c_a64e9bef21834853add76e6071dfdb42~mv2.png',
    alt: 'Medical weight loss consultation in Houston',
  },
];

const SLIDES_ES: Slide[] = [
  {
    src: SLIDES[0].src,
    alt: 'Clínico de Noble Health atendiendo a una paciente en su casa en Houston',
  },
  {
    src: SLIDES[1].src,
    alt: 'Consulta de terapia de testosterona con un clínico en Houston',
  },
  {
    src: SLIDES[2].src,
    alt: 'Terapia IV administrada por una clínica en Noble Health',
  },
  {
    src: SLIDES[3].src,
    alt: 'Consulta de pérdida de peso médica en Houston',
  },
];

export function HeroImageCarousel({ lang = 'en' }: { lang?: 'en' | 'es' }) {
  const slides = lang === 'es' ? SLIDES_ES : SLIDES;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  return (
    <div
      className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((slide, slideIndex) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          priority={slideIndex === 0}
          className={cn(
            'object-cover transition-opacity duration-700',
            slideIndex === index ? 'opacity-100' : 'opacity-0',
          )}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      ))}

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/25 px-2 py-1 backdrop-blur-sm">
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.src}
            type="button"
            aria-label={lang === 'es' ? `Ver imagen ${slideIndex + 1}` : `View image ${slideIndex + 1}`}
            aria-pressed={slideIndex === index}
            onClick={() => setIndex(slideIndex)}
            className={cn(
              'h-2 w-2 rounded-full transition-all',
              slideIndex === index ? 'w-5 bg-white' : 'bg-white/60 hover:bg-white',
            )}
          />
        ))}
      </div>
    </div>
  );
}
