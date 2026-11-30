import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { JsonLd } from '@/components/json-ld';
import { blogPosts, serviceBySlug, blogSeoDescription } from '@/lib/data';
import type { Metadata } from 'next';
import { BRAND } from '@/lib/brand-voice';
import { canonicalFor, fitDescription, fitTitle } from '@/lib/seo';

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamic = 'force-static';
export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: 'Post not found' };
  const title = fitTitle(post.title);
  const description = fitDescription(blogSeoDescription[post.slug]);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime: new Date(post.date).toISOString(),
      authors: [post.author],
      url: canonicalFor(`/blog/${post.slug}`),
      siteName: BRAND.legalName,
      images: [{ url: post.image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = (post.relatedServiceSlugs ?? [])
    .map((slug: string) => serviceBySlug[slug])
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    author: { '@type': 'Person', name: post.author },
    publisher: {
      '@type': 'Organization',
      name: BRAND.legalName,
      logo: {
        '@type': 'ImageObject',
        url: `${BRAND.domain}/logo.png`,
        width: 512,
        height: 512,
      },
    },
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    reviewedBy: { '@type': 'Organization', name: 'Noble Health clinical team' },
    mainEntityOfPage: `${BRAND.domain}/blog/${post.slug}`,
  };

  return (
    <div className="bg-background text-foreground">
      <JsonLd id={`blog-schema-${post.slug}`} data={articleSchema} />

        <article>
          <header className="bg-primary/5 py-12 md:py-16">
            <div className="container mx-auto px-4 max-w-3xl">
              <p className="text-sm font-semibold text-primary">
                <Link href="/blog" className="hover:underline">Blog</Link>
                {' '}&middot;{' '}
                {post.date} &middot; By {post.author}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Reviewed by the Noble Health clinical team &middot; Last reviewed November 2026
              </p>
              <h1 className="mt-4 font-headline text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
                {post.title}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>
            </div>
          </header>

          <div className="container mx-auto px-4 max-w-3xl -mt-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-none border shadow-lg">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
                priority
              />
            </div>
          </div>

          <div className="container mx-auto px-4 max-w-3xl py-12">
            <div
              className="prose prose-lg max-w-none font-serif prose-headings:font-headline prose-headings:text-foreground prose-headings:tracking-tight prose-p:text-foreground/80 prose-p:leading-8 prose-p:my-5 prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-3xl prose-h3:mt-8 prose-h3:text-xl prose-strong:text-foreground prose-li:text-foreground/80 prose-li:leading-7"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>

          <div className="container mx-auto px-4 max-w-3xl pb-12">
            <div className="rounded-none bg-secondary p-6">
              <h2 className="font-headline text-xl font-bold">About the author</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {post.author} is a Texas-licensed clinician at {BRAND.legalName} in Houston, TX. They see patients in our Katy clinic, via telehealth statewide, and on house calls across Greater Houston.
              </p>
              <p className="mt-3 text-xs text-muted-foreground">
                This article is for general information. It is not medical advice. Talk to a clinician before starting or changing any medication.
              </p>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="py-12 bg-secondary">
            <div className="container mx-auto px-4 max-w-5xl">
              <h2 className="font-headline text-2xl font-bold mb-6">Related services</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {related.map((r: { slug: string; title: string; pitch: string }) => (
                  <Link
                    key={r.slug}
                    href={`/services/${r.slug}`}
                    className="group rounded-none border bg-card p-5 hover:shadow-lg transition-all"
                  >
                    <h3 className="font-headline text-lg font-bold group-hover:text-primary">{r.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{r.pitch}</p>
                    <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      Learn more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="bg-primary text-primary-foreground py-12">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="font-headline text-2xl sm:text-3xl font-bold">Have a question for us?</h2>
            <p className="mt-2 text-base opacity-90">
              Same-day or next-day visits. Most insurance accepted. Or stay home and we will see you on video.
            </p>
            <Link href="/contact" className="mt-5 inline-flex items-center gap-2 font-semibold underline underline-offset-4 hover:opacity-90">
              Book a visit <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
    </div>
  );
}
