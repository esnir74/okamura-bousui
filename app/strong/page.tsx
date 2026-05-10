import Image from "next/image";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import { pages } from "@/data/site";

export default function StrongPage() {
  const page = pages.strong;

  return (
    <>
      <PageHero title={page.title} en={page.en} image={page.image} breadcrumb={page.title} />
      <section className="bg-base py-20">
        <div className="mx-auto grid max-w-content gap-12 px-6 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div className="relative aspect-[4/3] overflow-hidden bg-line">
            <Image src="/images/34318907_m.jpg" alt={page.title} fill className="object-cover" />
          </div>
          <div>
            <SectionTitle en="Strength" ja="雨漏り修繕のエキスパートとして" />
            <div className="space-y-5 text-sm leading-loose text-muted">
              {page.body.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
