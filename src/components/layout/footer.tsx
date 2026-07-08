import Link from "next/link";

import { Brand } from "@/components/ui/brand";
import { NAV_ITEMS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer data-testid="site-footer" className="border-t border-black/5 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Brand size="lg" />
            <p className="mt-6 max-w-md font-body text-[15px] leading-relaxed text-[#666]">
              A private practice curating a quiet portfolio of luxury villas worldwide. Every residence is considered,
              verified, and lived-in.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="label-eyebrow mb-5">Navigate</div>
            <ul className="space-y-3 font-body text-[14px] text-[#1a1a1a]">
              {[...NAV_ITEMS, { label: "Contact", href: "/contact" }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-[#666]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="label-eyebrow mb-5">Get in touch</div>
            <ul className="space-y-3 font-body text-[14px] text-[#1a1a1a]">
              <li>
                <a href={SITE.phoneHref} data-testid="footer-phone" className="transition-colors hover:text-[#666]">
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={SITE.emailHref} data-testid="footer-email" className="transition-colors hover:text-[#666]">
                  {SITE.email}
                </a>
              </li>
              <li className="leading-relaxed text-[#666]">{SITE.address}</li>
            </ul>
            <div className="mt-8 flex gap-6">
              {SITE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline font-body text-[13px] text-[#666] hover:text-[#1a1a1a]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-black/5 pt-8 md:flex-row md:items-center">
          <p className="font-body text-[12px] text-[#888]">© 2026 {SITE.brand}. All rights reserved.</p>
          <p className="font-body text-[12px] text-[#888]">Crafted with care · Privacy · Terms</p>
        </div>
      </div>
    </footer>
  );
}
