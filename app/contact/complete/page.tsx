import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import { pages } from "@/data/site";

export default function CompletePage() {
  const page = pages.complete;

  return (
    <>
      <PageHero title={page.title} en={page.en} image={page.image} breadcrumb={page.title} />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-6">
          <SectionTitle en="Complete" ja="お問い合わせありがとうございます" />
          <div className="space-y-5 text-sm leading-loose text-muted">
            {page.body.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <Link
            href="/"
            className="mt-10 inline-flex items-center gap-2 bg-water px-7 py-3 text-sm font-semibold text-white transition hover:bg-accent"
          >
            HOME
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
