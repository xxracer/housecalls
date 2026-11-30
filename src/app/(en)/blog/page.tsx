import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/lib/data';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { BRAND } from '@/lib/brand-voice';

export const metadata: Metadata = pageMetadata({
  title: 'Houston Health Blog',
  description: 'Plain-English health writing from Houston clinicians: medical weight loss, testosterone therapy, IV therapy, and primary care. What to expect and how to start.',
  path: '/blog',
  esPath: '/es/blog',
});

export default function BlogPage() {
  const sorted = [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1));
  const [hero, ...rest] = sorted;

  return (
    <div className="bg-background">
        <section className="bg-primary/5 py-16 md:py-20">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
              Health writing that doesn't talk down to you
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Ozempic, testosterone, IV therapy, men's health, and the questions Houston patients actually ask us. Written by the clinicians who prescribe this stuff every day.
            </p>
          </div>
        </section>

        {hero && (
          <section className="py-12">
            <div className="container mx-auto px-4">
              <Link href={`/blog/${hero.slug}`} className="group grid grid-cols-1 md:grid-cols-2 gap-8 items-center rounded-none border bg-card overflow-hidden hover:shadow-xl transition-all">
                <div className="relative aspect-[16/10] md:aspect-auto md:h-full">
                  <Image
                    src={hero.image}
                    alt={hero.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                </div>
                <div className="p-6 md:p-10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">Featured</p>
                  <h2 className="mt-2 font-headline text-2xl md:text-3xl font-bold group-hover:text-primary transition-colors">
                    {hero.title}
                  </h2>
                  <p className="mt-3 text-base text-muted-foreground line-clamp-3">{hero.excerpt}</p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {hero.date} &middot; {hero.author}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </div>
          </section>
        )}

        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-2xl font-bold mb-6">Latest posts</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group rounded-none border bg-card overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <p className="text-xs text-muted-foreground">{post.date} &middot; {post.author}</p>
                    <h3 className="mt-2 font-headline text-lg font-bold group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-3 flex-grow">{post.excerpt}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      Read article <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
    </div>
  );
}
