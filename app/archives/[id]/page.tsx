import Image from "next/image";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import { newsPosts } from "@/data/site";

export function generateStaticParams() {
  return newsPosts.map((post) => ({ id: post.id }));
}

export default async function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = newsPosts.find((item) => item.id === id);
  if (!post) notFound();

  return (
    <>
      <PageHero title={post.title} en="News" image={post.image} breadcrumb={post.title} />
      <article className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <time className="font-display text-xs text-muted">{post.date}</time>
            <span className="border border-copper/40 px-3 py-1 text-xs text-copper">{post.category}</span>
          </div>
          <div className="relative mb-10 aspect-[16/9] overflow-hidden bg-line">
            <Image src={post.image} alt={post.title} fill className="object-cover" />
          </div>
          <div className="space-y-5 text-sm leading-loose text-muted">
            {post.body.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </article>
      <Cta />
    </>
  );
}
