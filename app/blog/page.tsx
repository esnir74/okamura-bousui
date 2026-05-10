import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { newsPosts } from "@/data/site";

export default function BlogPage() {
  return (
    <>
      <PageHero title="お知らせ" en="News" image="/images/3727372_s.jpg" breadcrumb="お知らせ" />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-content px-6">
          <div className="grid gap-6">
            {newsPosts.map((post) => (
              <Link
                key={post.id}
                href={`/archives/${post.id}`}
                className="group grid gap-5 border border-line bg-base p-6 transition hover:border-accent md:grid-cols-[150px_1fr_auto] md:items-center"
              >
                <div>
                  <time className="font-display text-xs text-muted">{post.date}</time>
                  <p className="mt-2 w-fit border border-copper/40 px-3 py-1 text-xs text-copper">
                    {post.category}
                  </p>
                </div>
                <h2 className="text-lg font-semibold text-ink group-hover:text-accent">{post.title}</h2>
                <ArrowRight size={18} className="text-water transition group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
