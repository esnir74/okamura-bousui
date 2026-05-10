import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import { pages, serviceItems } from "@/data/site";

export default function AboutPage() {
  const page = pages.about;

  return (
    <>
      <PageHero title={page.title} en={page.en} image={page.image} breadcrumb={page.title} />
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-content gap-12 px-6 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionTitle en="Service" ja="防水工事の依頼をご検討中の方はぜひ弊社へ！" />
            <div className="space-y-5 text-sm leading-loose text-muted">
              {page.body.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-2 bg-water px-7 py-3 text-sm font-semibold text-white transition hover:bg-accent"
            >
              お問い合わせ
              <ArrowRight size={16} />
            </Link>
          </div>
          <div>
            <div className="relative aspect-[4/3] overflow-hidden bg-line">
              <Image src="/images/22875445_s.jpg" alt="業務内容" fill className="object-cover" />
            </div>
            <div className="mt-6 grid gap-3">
              {serviceItems.map((item) => (
                <div key={item} className="border border-line bg-base px-5 py-4 text-sm font-semibold">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
