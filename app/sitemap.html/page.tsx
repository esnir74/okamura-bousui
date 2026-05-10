import Link from "next/link";
import PageHero from "@/components/PageHero";
import { archiveMonths, columns, newsPosts, sitemapLinks } from "@/data/site";

export default function SitemapHtmlPage() {
  return (
    <>
      <PageHero title="XML Sitemap Index" en="Sitemap" image="/images/22096224_s.jpg" breadcrumb="XML Sitemap Index" />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="grid gap-3">
            {sitemapLinks.map((item) => (
              <Link key={item.href} href={item.href} className="border border-line bg-base px-5 py-4 text-sm hover:border-accent">
                {item.label}
              </Link>
            ))}
            {archiveMonths.map((item) => (
              <Link key={item.href} href={item.href} className="border border-line bg-base px-5 py-4 text-sm hover:border-accent">
                {item.label}
              </Link>
            ))}
            {newsPosts.map((item) => (
              <Link key={item.id} href={`/archives/${item.id}`} className="border border-line bg-base px-5 py-4 text-sm hover:border-accent">
                {item.title}
              </Link>
            ))}
            {columns.map((item) => (
              <Link key={item.id} href={`/column/bousuikouji/${item.id}`} className="border border-line bg-base px-5 py-4 text-sm hover:border-accent">
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
