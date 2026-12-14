import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { MediaSlot } from "@/components/MediaSlot";
import { PageHeader } from "@/components/PageHeader";
import { BLOG_POSTS } from "@/data/blog";
import { CONTACTS, SITE_URL } from "@/data/company";
import { buildBreadcrumbJsonLd } from "@/data/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industrial Lifting & Logistics Guides | Lian Ann Transport",
  description:
    "Practical guides on choosing 2T–23T forklifts for machinery shifting, low loader vs lorry crane transport, and storage planning in Selangor & Klang Valley.",
  alternates: {
    canonical: `${SITE_URL}/blog/`,
  },
  openGraph: {
    title: "Industrial Lifting & Logistics Guides | Lian Ann Transport",
    description:
      "Practical guides on choosing 2T–23T forklifts for machinery shifting, low loader vs lorry crane transport, and storage planning in Selangor & Klang Valley.",
    url: `${SITE_URL}/blog/`,
    locale: "en_MY",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/og-cover.jpg`,
        width: 1600,
        height: 1000,
        alt: "Lian Ann Transport heavy-duty forklift fleet in Shah Alam, Selangor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Industrial Lifting & Logistics Guides | Lian Ann Transport",
    description:
      "Practical guides on choosing 2T–23T forklifts for machinery shifting, low loader vs lorry crane transport, and storage planning in Selangor & Klang Valley.",
    images: [`${SITE_URL}/images/og-cover.jpg`],
  },
};

export default function BlogIndexPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog/" },
  ]);

  return (
    <>
      <PageHeader
        title="Operations & Equipment Guides"
        description="Practical reference notes on heavy-duty forklift selection, low-bed haulage, lorry cranes and industrial storage across Selangor and the Klang Valley."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
        contact={CONTACTS.forklift}
        whatsappLabel="Enquire With Our Team"
        location="blog_index_header"
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <article key={post.slug} className="flex flex-col">
                <Link href={`/blog/${post.slug}/`} className="block">
                  <MediaSlot assetKey={post.mediaKey} aspectClassName="aspect-[4/3]" />
                </Link>
                <div className="mt-5 flex flex-1 flex-col">
                  <p className="text-xs font-bold uppercase tracking-wider text-red-700">
                    {post.category} &middot; {post.readTime}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-slate-950">
                    <Link
                      href={`/blog/${post.slug}/`}
                      className="hover:text-red-700"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-slate-700">
                    {post.description}
                  </p>
                  <div className="mt-5 border-t border-slate-200 pt-3.5">
                    <Link
                      href={`/blog/${post.slug}/`}
                      className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Need Help Specifying Equipment for Your Site?"
        description="Message our Shah Alam operations team with your load weight, dimensions and site address."
        contact={CONTACTS.forklift}
        whatsappLabel="WhatsApp +60 17-374 6886"
        location="blog_index_cta"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
