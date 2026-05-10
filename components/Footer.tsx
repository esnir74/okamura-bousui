import Link from "next/link";
import { navItems, siteConfig } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-soot text-white/70">
      <div className="max-w-content mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <p className="font-serif text-white text-lg font-bold mb-2">
              オカムラ防水工業
            </p>
            <p className="font-display text-xs tracking-widest uppercase text-white/40 mb-6">
              Okamura Waterproofing
            </p>
            <p className="text-sm leading-relaxed">
              地元の埼玉で30余年。防水・水漏れ・雨漏りの工事を行っております。
            </p>
          </div>

          <div>
            <p className="text-white text-sm font-medium mb-5 tracking-wider uppercase font-display text-xs">
              Navigation
            </p>
            <nav className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm hover:text-accent transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-white text-xs font-display uppercase tracking-widest mb-5">
              Contact
            </p>
            <address className="not-italic text-sm space-y-2">
              <p>{siteConfig.address}</p>
              <p>
                TEL：
                <a
                  href={`tel:${siteConfig.tel}`}
                  className="hover:text-accent transition-colors"
                >
                  {siteConfig.tel}
                </a>
              </p>
              <p>
                営業電話お断り
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 text-center text-xs text-white/30">
          Copyright &copy; オカムラ防水工業, {new Date().getFullYear()} All Rights
          Reserved.
        </div>
      </div>
    </footer>
  );
}
