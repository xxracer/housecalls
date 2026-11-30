import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { blogPostsEs } from '@/lib/i18n/es/blog';
import { esPageMetadata } from '@/lib/i18n/es/seo';

export const metadata: Metadata = esPageMetadata({
  title: 'Blog de salud en Houston',
  description:
    'Guías claras sobre semaglutida, testosterona, visitas a domicilio y cuidado primario en Houston, escritas por el equipo clínico de Noble Health House Calls.',
  path: '/es/blog',
  enPath: '/blog',
});

export default function EsBlogPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16 md:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">Blog de salud</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Guías claras sobre pérdida de peso, testosterona, visitas a domicilio y cuidado primario en Houston.
        </p>
      </div>
      <div className="mt-12 space-y-4">
        {blogPostsEs.map((post) => (
          <Link
            key={post.slug}
            href={`/es/blog/${post.slug}`}
            className="block rounded-none border bg-card p-6 transition-colors hover:border-primary"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">{post.date} · {post.author}</p>
            <h2 className="mt-2 font-headline text-2xl font-bold">{post.title}</h2>
            <p className="mt-2 text-muted-foreground">{post.excerpt}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              Leer la guía <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
