"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Droplets, ShieldCheck, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import Cta from "@/components/Cta";
import SectionTitle from "@/components/SectionTitle";
import { FadeIn, FadeUp } from "@/components/FadeIn";
import { columns, newsPosts, pages, serviceItems } from "@/data/site";

function Hero() {
  return (
    <section className="relative flex min-h-screen items-end overflow-hidden">
      <motion.div
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 7, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="/images/34318907_m.jpg"
          alt="防水工事"
          fill
          priority
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-soot/55 via-soot/35 to-soot/80" />
      <div className="relative mx-auto w-full max-w-content px-6 pb-20 pt-36">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-5 font-display text-xs uppercase tracking-[0.28em] text-accent drop-shadow-md"
        >
          Okamura Waterproofing
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-4xl font-serif text-4xl leading-tight text-white md:text-6xl"
        >
          防水、水漏れ、雨漏り工事をお探しなら
          <br />
          埼玉県松伏町のオカムラ防水工業へ
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
          className="mt-7 max-w-2xl text-sm leading-loose text-white/90 drop-shadow md:text-base"
        >
          地元の埼玉で30余年。雨漏り修繕のエキスパートとして、どんな水漏れも“ピタリ”と止めてみせます。
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-9 flex flex-col gap-4 sm:flex-row"
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white px-7 py-3 text-sm font-semibold text-water transition hover:bg-accent hover:text-white"
          >
            お問い合わせ
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center gap-2 bg-water px-7 py-3 text-sm font-semibold text-white transition hover:bg-accent"
          >
            業務内容
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-white/60"
      >
        <span className="font-display text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <ChevronDown size={15} />
      </motion.div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />

      <section className="border-b border-line bg-white py-12">
        <div className="mx-auto max-w-content px-6">
          <div className="mb-5 flex items-center justify-between">
            <p className="font-display text-xs uppercase tracking-[0.3em] text-muted">News</p>
            <Link href="/blog" className="text-sm font-semibold text-water hover:text-accent">
              お知らせ
            </Link>
          </div>
          <div className="divide-y divide-line">
            {newsPosts.map((post) => (
              <Link
                href={`/archives/${post.id}`}
                key={post.id}
                className="group grid gap-3 py-5 md:grid-cols-[120px_120px_1fr] md:items-center"
              >
                <time className="font-display text-xs text-muted">{post.date}</time>
                <span className="w-fit border border-copper/40 px-3 py-1 text-xs text-copper">
                  {post.category}
                </span>
                <span className="text-sm font-medium text-ink transition group-hover:text-accent">
                  {post.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-base py-24">
        <div className="mx-auto grid max-w-content gap-14 px-6 md:grid-cols-2 md:items-center">
          <FadeUp>
            <SectionTitle en="About" ja="オカムラ防水工業について" />
            <div className="space-y-5 text-sm leading-loose text-muted">
              <p>
                小さな工事から大きな工事まで、防水のことなら当社にお任せ！皆様のお悩みに合わせて最適な施工をさせて頂きます。
              </p>
              <p>
                オカムラ防水工業では埼玉近郊のお客様を中心に、防水、水漏れ、雨漏り工事を行っております。
              </p>
              <p>
                住宅の雨漏り、水漏れ、アパートの屋上防水などに関するお悩みはありませんか？雨漏り修繕のエキスパートとして、お客様のお悩みを解決させていただきます。
              </p>
            </div>
          </FadeUp>
          <FadeIn>
            <div className="relative aspect-[4/3] overflow-hidden bg-line">
              <Image src="/images/24462706_s.jpg" alt="防水工事" fill className="object-cover" />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-soot py-24 text-white">
        <div className="mx-auto max-w-content px-6">
          <SectionTitle en="Strength" ja="オカムラ防水の強み" light />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { icon: ShieldCheck, text: "地元の埼玉で30余年。" },
              { icon: Droplets, text: "どんな水漏れも“ピタリ”と止めます。" },
              { icon: Wrench, text: "小さな工事から大きな工事まで、防水の事なら当社にお任せください。" },
            ].map((item) => (
              <FadeUp key={item.text} className="border border-white/10 bg-white/[0.04] p-8">
                <item.icon className="mb-8 text-accent" size={28} />
                <p className="text-sm leading-loose text-white/80">{item.text}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-content px-6">
          <SectionTitle en="Service" ja="業務内容" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceItems.map((item) => (
              <div key={item} className="border border-line bg-base p-6">
                <p className="text-sm font-semibold text-ink">{item}</p>
              </div>
            ))}
          </div>
          <Link
            href="/about"
            className="mt-10 inline-flex items-center gap-2 bg-water px-7 py-3 text-sm font-semibold text-white transition hover:bg-accent"
          >
            業務内容を見る
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="bg-linen py-24">
        <div className="mx-auto max-w-content px-6">
          <SectionTitle en="Column" ja="コラム" />
          <div className="grid gap-6 md:grid-cols-3">
            {columns.slice(0, 3).map((post) => (
              <Link
                key={post.id}
                href={`/column/bousuikouji/${post.id}`}
                className="group bg-white"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={post.image} alt={post.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <time className="font-display text-xs text-muted">{post.date}</time>
                  <h3 className="mt-3 text-base font-semibold leading-relaxed group-hover:text-accent">
                    {post.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-content gap-10 px-6 md:grid-cols-[1fr_1.1fr] md:items-center">
          <FadeUp>
            <SectionTitle en="Company" ja="会社概要" />
            <p className="text-sm leading-loose text-muted">
              {pages.information.body[0]}
            </p>
            <Link
              href="/information"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-water hover:text-accent"
            >
              会社概要を見る
              <ArrowRight size={16} />
            </Link>
          </FadeUp>
          <FadeIn>
            <div className="grid gap-px overflow-hidden border border-line bg-line">
              <div className="grid bg-white p-5 text-sm md:grid-cols-[160px_1fr]">
                <span className="text-muted">会社名</span>
                <span className="font-semibold">オカムラ防水工業</span>
              </div>
              <div className="grid bg-white p-5 text-sm md:grid-cols-[160px_1fr]">
                <span className="text-muted">所在地</span>
                <span>埼玉県北葛飾郡松伏町ゆめみ野6丁目1-7</span>
              </div>
              <div className="grid bg-white p-5 text-sm md:grid-cols-[160px_1fr]">
                <span className="text-muted">電話番号</span>
                <span>090-8817-6599</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <Cta message="このような防水工事のお悩みも弊社へ！" />
    </>
  );
}
