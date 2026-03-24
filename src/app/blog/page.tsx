import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Tag } from "lucide-react";
import { SITE_CONFIG, BLOG_POSTS } from "@/lib/data";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Blog | Foot & Ankle Health Articles",
  description:
    "Educational articles about foot and ankle health from the podiatrists at Advanced Foot & Ankle Center. Learn about treatments, prevention, and foot care tips.",
  alternates: { canonical: `${SITE_CONFIG.url}/blog` },
};

export default function BlogPage() {
  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="bg-gradient-to-br from-navy-950 to-primary-950 py-16 md:py-24">
        <div className="container-custom text-center">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-accent-400 mb-4">Blog</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Foot & Ankle Health Articles</h1>
          <p className="text-lg text-primary-200/80 max-w-2xl mx-auto">
            Expert insights, treatment information, and foot care tips from our board-certified podiatrists.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Featured Post */}
          <div className="mb-12">
            <Link href={`/blog/${BLOG_POSTS[0].id}`} className="group block bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl overflow-hidden border border-navy-100/50 hover:shadow-xl transition-all">
              <div className="grid md:grid-cols-2">
                <div className="h-64 md:h-auto bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
                  <Tag className="h-16 w-16 text-primary-300" />
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-medium text-primary-600 bg-primary-100 px-3 py-1 rounded-full">{BLOG_POSTS[0].category}</span>
                    <span className="text-xs text-navy-900/50 flex items-center gap-1"><Clock className="h-3 w-3" /> {BLOG_POSTS[0].readTime}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-navy-950 mb-3 group-hover:text-primary-600 transition-colors">{BLOG_POSTS[0].title}</h2>
                  <p className="text-navy-900/70 mb-4">{BLOG_POSTS[0].excerpt}</p>
                  <span className="text-sm font-semibold text-primary-600 flex items-center gap-1">
                    Read Article <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* Post Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(1).map((post) => (
              <Link key={post.id} href={`/blog/${post.id}`} className="card group">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">{post.category}</span>
                  <span className="text-xs text-navy-900/50 flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
                </div>
                <h3 className="text-lg font-bold text-navy-950 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">{post.title}</h3>
                <p className="text-sm text-navy-900/60 mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-navy-900/40">{new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                  <span className="text-sm font-semibold text-primary-600 flex items-center gap-1">
                    Read <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe / CTA */}
      <section className="section-padding bg-navy-50/50">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-navy-950 mb-4">Stay Informed About Foot Health</h2>
          <p className="text-navy-900/60 mb-8">
            Have questions about a foot or ankle condition? Our blog covers common concerns and the latest treatment options. For personalized advice, schedule a consultation with our podiatrists.
          </p>
          <Link href="/contact" className="btn-primary">
            Schedule a Consultation <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
