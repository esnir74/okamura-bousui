import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { newsPosts } from "@/data/site";

export function generateStaticParams() {
  return [{ slug: "blog01" }];
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== "blog01") notFound();

  return (
    <>
      <PageHero title="お客さまへ" en="Category" image="/images/3727372_s.jpg" breadcrumb="お客さまへ" />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-content px-6">
          <div className="grid gap-5">
            {newsPosts.map((post) => (
              <Link key={post.id} href={`/archives/${post.id}`} className="border border-line bg-base p-6 transition hover:border-accent">
                <time className="font-display text-xs text-muted">{post.date}</time>
                <h2 className="mt-3 text-lg font-semibold">{post.title}</h2>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
