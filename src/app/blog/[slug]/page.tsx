import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Phone } from "lucide-react";
import { SITE_CONFIG, BLOG_POSTS } from "@/lib/data";
import { generateBreadcrumbSchema, generateArticleSchema } from "@/lib/schema";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = BLOG_POSTS.find((p) => p.id === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${SITE_CONFIG.url}/blog/${post.id}` },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = BLOG_POSTS.find((p) => p.id === params.slug);
  if (!post) notFound();

  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
    { name: post.title, url: `/blog/${post.id}` },
  ]);
  const articleSchema = generateArticleSchema(post);
  const otherPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <section className="bg-gradient-to-br from-navy-950 to-primary-950 py-16 md:py-20">
        <div className="container-custom max-w-4xl">
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-primary-300 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" /> All Articles
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-medium text-accent-400 bg-white/10 px-3 py-1 rounded-full">{post.category}</span>
            <span className="text-xs text-primary-300 flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{post.title}</h1>
          <p className="text-primary-200/70 text-sm">
            Published {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} by Advanced Foot & Ankle Center
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            <article className="lg:col-span-2 prose prose-lg max-w-none">
              <p className="text-lg text-navy-900/80 leading-relaxed">{post.excerpt}</p>
              <div className="bg-navy-50/50 rounded-2xl p-8 border border-navy-100/30 my-8">
                <p className="text-navy-900/70 text-center italic">
                  This article provides general information about {post.title.toLowerCase()}. For personalized medical advice, please schedule a consultation with one of our board-certified podiatrists.
                </p>
              </div>
              <p className="text-navy-900/70 leading-relaxed">
                At Advanced Foot & Ankle Center, our board-certified podiatrists have extensive experience treating this and related conditions. We combine the latest evidence-based approaches with advanced technology to provide the best possible outcomes for our patients.
              </p>
              <p className="text-navy-900/70 leading-relaxed">
                If you&apos;re experiencing symptoms related to this condition, don&apos;t wait for them to worsen. Early intervention often leads to better outcomes and can help you avoid more invasive treatments down the road.
              </p>
            </article>

            <aside className="space-y-6">
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Have Questions?</h3>
                <p className="text-primary-100 text-sm mb-4">Our podiatrists are here to help with personalized advice.</p>
                <Link href="/contact" className="btn-accent w-full text-center text-sm mb-3">Book Consultation</Link>
                <a href={SITE_CONFIG.phoneHref} className="flex items-center justify-center gap-2 text-sm text-primary-200 hover:text-white">
                  <Phone className="h-4 w-4" /> {SITE_CONFIG.phone}
                </a>
              </div>

              <div className="card-flat">
                <h3 className="font-bold text-navy-950 mb-4">More Articles</h3>
                <div className="space-y-4">
                  {otherPosts.map((p) => (
                    <Link key={p.id} href={`/blog/${p.id}`} className="block group">
                      <h4 className="text-sm font-semibold text-navy-950 group-hover:text-primary-600 transition-colors line-clamp-2 mb-1">{p.title}</h4>
                      <span className="text-xs text-navy-900/50">{new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
