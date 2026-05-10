import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { archiveMonths, newsPosts } from "@/data/site";

export function generateStaticParams() {
  return archiveMonths.map((item) => {
    const [, , , year, month] = item.href.split("/");
    return { year, month };
  });
}

export default async function ArchiveMonthPage({
  params,
}: {
  params: Promise<{ year: string; month: string }>;
}) {
  const { year, month } = await params;
  const archive = archiveMonths.find((item) => item.href === `/archives/date/${year}/${month}`);
  if (!archive) notFound();
  const posts = newsPosts.filter((post) => archive.ids.includes(post.id));

  return (
    <>
      <PageHero title={archive.label} en="Archive" image="/images/3727372_s.jpg" breadcrumb={archive.label} />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-content px-6">
          <div className="grid gap-5">
            {posts.map((post) => (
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
