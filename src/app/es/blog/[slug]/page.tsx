import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Phone } from 'lucide-react';
import { blogPostsEs, blogPostBySlugEs } from '@/lib/i18n/es/blog';
import { esPageMetadata } from '@/lib/i18n/es/seo';
import { BRAND } from '@/lib/brand-voice';
import { Button } from '@/components/ui/button';

type Props = { params: Promise<{ slug: string }> };

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return blogPostsEs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPostBySlugEs[slug];
  if (!post) return { title: 'Artículo no encontrado' };
  return esPageMetadata({
    title: post.seoTitle,
    description: `${post.excerpt} Guía del equipo clínico de Noble Health House Calls en Houston, Texas.`.slice(0, 160),
    path: `/es/blog/${post.slug}`,
  });
}

export default async function EsBlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPostBySlugEs[slug];
  if (!post) notFound();

  return (
    <article className="bg-background">
      <header className="bg-secondary/50 py-12 md:py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <p className="text-sm font-semibold text-primary">
            <Link href="/es/blog" className="hover:underline">Blog</Link> · {post.date} · {post.author}
          </p>
          <h1 className="mt-4 font-headline text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl">{post.title}</h1>
          <p className="mt-3 text-xs text-muted-foreground">Revisado por el equipo clínico de Noble Health · Noviembre de 2026</p>
        </div>
      </header>
      <div className="container mx-auto max-w-3xl px-4 py-12">
        <div className="prose prose-lg max-w-none font-serif prose-headings:font-headline prose-headings:text-foreground prose-headings:tracking-tight prose-p:text-foreground/80 prose-p:leading-8 prose-p:my-5 prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-3xl prose-h3:mt-8 prose-h3:text-xl prose-strong:text-foreground prose-li:text-foreground/80 prose-li:leading-7" dangerouslySetInnerHTML={{ __html: post.content }} />
        <div className="mt-10 rounded-none border bg-card p-6 text-center">
          <p className="font-semibold">¿Quieres hablar con un clínico?</p>
          <p className="mt-1 text-sm text-muted-foreground">Aceptamos la mayoría de seguros. Citas el mismo día o al siguiente.</p>
          <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild className="font-bold"><Link href="/es/contacto">Reservar una visita <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            <Button asChild variant="outline" className="font-bold"><a href={`tel:${BRAND.phoneE164.replace('+', '')}`}><Phone className="mr-2 h-4 w-4" /> {BRAND.phone}</a></Button>
          </div>
        </div>
      </div>
    </article>
  );
}
