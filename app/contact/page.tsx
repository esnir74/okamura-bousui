import Link from "next/link";
import { Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import { pages, siteConfig } from "@/data/site";

export default function ContactPage() {
  const page = pages.contact;

  return (
    <>
      <PageHero title={page.title} en={page.en} image={page.image} breadcrumb={page.title} />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6">
          <SectionTitle en="Contact" ja="お問い合わせは、お電話でお願いいたします。" />
          <div className="mb-10 border border-line bg-base p-8 text-center">
            <p className="mb-4 text-sm text-muted">電話番号</p>
            <a
              href={`tel:${siteConfig.tel}`}
              className="inline-flex items-center justify-center gap-3 bg-water px-8 py-4 text-2xl font-semibold text-white transition hover:bg-accent"
            >
              <Phone size={22} />
              {siteConfig.tel}
            </a>
            <p className="mt-5 text-sm font-semibold text-red-600">※営業電話お断り</p>
          </div>
          <div className="space-y-5 text-sm leading-loose text-muted">
            {page.body.slice(3).map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <Link
            href="/contact/complete"
            className="mt-10 inline-flex bg-white px-6 py-3 text-sm font-semibold text-water underline underline-offset-4"
          >
            お問い合わせありがとうございます
          </Link>
        </div>
      </section>
    </>
  );
}
