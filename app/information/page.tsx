import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import { pages, siteConfig } from "@/data/site";

const companyRows = [
  ["会社名", "オカムラ防水工業"],
  ["住所", siteConfig.address],
  ["電話番号", siteConfig.tel],
  ["業務内容", "防水工事"],
];

export default function InformationPage() {
  const page = pages.information;

  return (
    <>
      <PageHero title={page.title} en={page.en} image={page.image} breadcrumb={page.title} />
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-content gap-12 px-6 md:grid-cols-[1fr_1fr]">
          <div>
            <SectionTitle en="Information" ja="雨漏りに伴う防水工事は弊社へ！" />
            <div className="space-y-5 text-sm leading-loose text-muted">
              {page.body.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
          <div className="overflow-hidden border border-line bg-line">
            {companyRows.map(([label, value]) => (
              <div key={label} className="grid gap-2 border-b border-line bg-base p-5 text-sm last:border-b-0 md:grid-cols-[120px_1fr]">
                <span className="text-muted">{label}</span>
                <span className="font-medium text-ink">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
