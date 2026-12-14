import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { MediaSlot } from "@/components/MediaSlot";
import { PageHeader } from "@/components/PageHeader";
import { BLOG_POSTS, getBlogPost } from "@/data/blog";
import { COMPANY_INFO, CONTACTS, SITE_URL } from "@/data/company";
import { buildBreadcrumbJsonLd } from "@/data/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const canonical = `${SITE_URL}/blog/${post.slug}/`;
  const ogImg = `${SITE_URL}/images/og-cover.jpg`;
  return {
    title: `${post.title} | ${COMPANY_INFO.displayName}`,
    description: post.description,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description: post.description,
      url: canonical,
      locale: "en_MY",
      type: "article",
      images: [
        {
          url: ogImg,
          width: 1600,
          height: 1000,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [ogImg],
    },
  };
}

export default async function BlogArticlePage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog/" },
    { name: post.title, path: `/blog/${post.slug}/` },
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedDate,
    author: {
      "@type": "Organization",
      name: COMPANY_INFO.legalName,
    },
    publisher: {
      "@type": "Organization",
      name: COMPANY_INFO.legalName,
    },
  };

  return (
    <>
      <PageHeader
        title={post.title}
        description={post.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog/" },
          { label: post.category },
        ]}
        location="blog_article_header"
      />

      <article className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 text-sm text-slate-600">
            <span>
              {post.category} &middot; {post.readTime}
            </span>
            <time dateTime={post.publishedDate}>{post.publishedDate}</time>
          </div>

          <MediaSlot assetKey={post.mediaKey} priority aspectClassName="aspect-[3/2]" />

          <div className="mt-10 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-base leading-relaxed text-slate-800 sm:text-[17px]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2 border-l-2 border-[#DC251D] pl-4 text-base text-slate-800">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-[15px] font-semibold">
            <Link
              href="/blog/"
              className="inline-flex items-center gap-1.5 text-slate-700 underline-offset-4 hover:text-slate-950 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Guides</span>
            </Link>
            <Link
              href={post.relatedServiceHref}
              className="inline-flex items-center gap-1.5 text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
            >
              <span>{post.relatedServiceLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>

      <CtaBanner
        heading="Plan Your Next Heavy Lift or Haulage Job"
        description="Speak directly with our Shah Alam team for 2T–23T forklift availability, machinery shifting, low-bed transport or storage."
        contact={CONTACTS.forklift}
        whatsappLabel="WhatsApp +60 17-374 6886"
        location="blog_article_cta"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </>
  );
}
