import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { columns } from "@/data/site";

export default function ColumnPage() {
  return (
    <>
      <PageHero title="コラム" en="Column" image="/images/5050292_s.jpg" breadcrumb="コラム" />
      <section className="bg-linen py-20">
        <div className="mx-auto max-w-content px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {columns.map((post) => (
              <Link key={post.id} href={`/column/bousuikouji/${post.id}`} className="group bg-white">
                <div className="relative aspect-[4/3] overflow-hidden bg-line">
                  <Image src={post.image} alt={post.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <time className="font-display text-xs text-muted">{post.date}</time>
                  <p className="mt-2 w-fit border border-copper/40 px-3 py-1 text-xs text-copper">
                    {post.category}
                  </p>
                  <h2 className="mt-4 text-base font-semibold leading-relaxed group-hover:text-accent">
                    {post.title}
                  </h2>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
