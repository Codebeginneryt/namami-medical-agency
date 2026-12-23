import Link from "next/link";
import Image from "next/image";
import { navLinks, siteConfig } from "@/data/site";
import {
  IconCart,
  IconClock,
  IconExplore,
  IconMail,
  IconPhone,
  IconPin,
  IconShield,
  navIcons,
} from "@/components/Icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8 bg-navy-deep pb-7 pt-16 text-white/80">
      <div className="container-site">
        <div className="grid gap-9 md:grid-cols-[1.4fr_0.7fr_0.7fr_1fr]">
          <div>
            <div className="mb-4 inline-flex rounded-xl bg-white px-3 py-2">
              <Image
                src="/images/logo-h56.png"
                alt="Namami Medical Agency"
                width={140}
                height={48}
                className="h-12 w-auto"
              />
            </div>
            <p className="text-[0.92rem]">
              GST-registered pharmaceutical distributor for chemists, clinics
              and hospitals in Palwal, Haryana. {siteConfig.tagline}.
            </p>
            <p className="mt-3 text-[0.92rem]">
              <strong className="text-white">GSTIN</strong> {siteConfig.gstin}
              <br />
              <strong className="text-white">Legal name</strong>{" "}
              {siteConfig.legalName}
            </p>
          </div>

          <div>
            <h4 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-white">
              <IconExplore size={15} />
              Explore
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => {
                const Icon = navIcons[link.href];
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-2 text-[0.92rem] text-white/70 hover:text-white"
                    >
                      {Icon ? <Icon size={14} /> : null}
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/admin/login"
                  className="inline-flex items-center gap-2 text-[0.92rem] text-white/70 hover:text-white"
                >
                  <IconShield size={14} />
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-white">
              <IconCart size={15} />
              For buyers
            </h4>
            <ul className="space-y-2 text-[0.92rem]">
              <li>
                <Link href="/catalog" className="text-white/70 hover:text-white">
                  Full item list
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-white/70 hover:text-white">
                  Product photos
                </Link>
              </li>
              <li>
                <Link
                  href="/products?group=new"
                  className="text-white/70 hover:text-white"
                >
                  New arrivals
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/70 hover:text-white">
                  Send enquiry
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-white">
              <IconPin size={15} />
              Visit us
            </h4>
            <ul className="space-y-2.5 text-[0.92rem]">
              <li className="flex items-start gap-2">
                <IconPhone size={14} className="mt-0.5 opacity-75" />
                <a href={`tel:${siteConfig.phoneRaw}`} className="text-white/70 hover:text-white">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <IconMail size={14} className="mt-0.5 opacity-75" />
                <a href={`mailto:${siteConfig.email}`} className="text-white/70 hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <IconPin size={14} className="mt-0.5 opacity-75" />
                <span>
                  {siteConfig.address.line2}
                  <br />
                  {siteConfig.address.line3}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <IconClock size={14} className="mt-0.5 opacity-75" />
                <span>{siteConfig.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-sm text-white/50">
          <span>
            © {year} {siteConfig.name}. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href="/terms" className="text-white/60 hover:text-white">
              Terms & Conditions
            </Link>
            <Link href="/privacy" className="text-white/60 hover:text-white">
              Privacy Policy
            </Link>
            <span>
              Medicine wholesaler · {siteConfig.geo.locality},{" "}
              {siteConfig.geo.region}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
