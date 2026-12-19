"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, siteConfig } from "@/data/site";
import { IconPhone, IconWhatsApp } from "@/components/Icons";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 h-[68px] transition ${
        open || scrolled
          ? "border-b border-line bg-white shadow-soft"
          : "border-b border-transparent bg-white/95 backdrop-blur-[16px]"
      }`}
    >
      <div className="container-site flex h-full items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center" aria-label={siteConfig.name}>
          <Image
            src="/images/logo-h56.png"
            alt="Namami Medical Agency"
            width={150}
            height={52}
            priority
            sizes="150px"
            className="h-11 w-auto md:h-[52px]"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-2.5 pb-2 pt-1.5 text-[0.86rem] font-semibold transition-colors ${
                  active ? "text-navy" : "text-muted hover:text-navy"
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0.5 left-2.5 right-2.5 h-0.5 rounded-sm transition ${
                    active ? "bg-navy" : "bg-transparent"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a className="btn btn-outline btn-sm" href={`tel:${siteConfig.phoneRaw}`}>
            <IconPhone size={14} />
            Call
          </a>
          <a
            className="btn btn-primary btn-sm"
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconWhatsApp size={14} />
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border text-navy transition md:hidden ${
            open ? "border-navy bg-navy text-white" : "border-line bg-white"
          }`}
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 top-[68px] z-40 md:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute inset-0 bg-navy/40 backdrop-blur-[2px]"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />

          <nav
            className="absolute inset-x-0 top-0 flex max-h-[calc(100dvh-68px)] animate-drop-in flex-col overflow-y-auto bg-white shadow-card"
            aria-label="Mobile"
          >
            <div className="flex flex-col px-2 py-3">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`mx-2 flex items-center justify-between rounded-xl px-4 py-3.5 text-[1.05rem] font-semibold transition ${
                      active
                        ? "bg-soft text-navy"
                        : "text-ink hover:bg-soft/70 hover:text-navy"
                    }`}
                  >
                    <span className="relative pl-3">
                      <span
                        className={`absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-full ${
                          active ? "bg-navy" : "bg-transparent"
                        }`}
                      />
                      {link.label}
                    </span>
                    <span className={`text-sm ${active ? "text-navy" : "text-muted"}`}>
                      ›
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="mt-auto border-t border-line bg-soft/80 px-4 py-4">
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  className="btn btn-outline w-full"
                  href={`tel:${siteConfig.phoneRaw}`}
                  onClick={() => setOpen(false)}
                >
                  <IconPhone size={15} />
                  Call
                </a>
                <a
                  className="btn btn-primary w-full"
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                >
                  <IconWhatsApp size={15} />
                  WhatsApp
                </a>
              </div>
              <p className="mt-3 text-center text-xs text-muted">{siteConfig.phone}</p>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
