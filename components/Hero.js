"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import {
  IconArrow,
  IconBox,
  IconBuilding,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconList,
  IconProducts,
  IconShield,
  IconWhatsApp,
} from "@/components/Icons";

const HERO_IMAGE = "/images/hero-medical.webp";
const HERO_BLUR =
  "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAACwAwCdASoUAA8APzmEuVOvKKWisAgB4CcJZACdAB00/h9MKHQkmAD90yD0gG/a59hsDIQ8b57b5tbxUw9MgBI8rVmHEsepoWsRfjQ8QOBux9vIOTUM69VF3nnP6uTXI9V0X7ZBLofQAA==";

export default function Hero({ slides }) {
  const [active, setActive] = useState(0);
  const current = slides[active] || slides[0];
  const total = slides?.length || 0;

  useEffect(() => {
    if (!total) return undefined;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % total);
    }, 4800);
    return () => clearInterval(id);
  }, [total]);

  function prev() {
    setActive((i) => (i - 1 + total) % total);
  }

  function next() {
    setActive((i) => (i + 1) % total);
  }

  if (!current) return null;

  return (
    <section
      className="relative flex min-h-[calc(100vh-68px)] items-center overflow-hidden bg-[radial-gradient(720px_420px_at_88%_28%,rgba(30,136,229,0.16),transparent_60%),radial-gradient(520px_320px_at_8%_90%,rgba(0,45,88,0.05),transparent_55%),linear-gradient(180deg,#fff_0%,#f4f9fd_48%,#eef5fb_100%)] text-ink"
      aria-label="Introduction"
    >
      <div className="container-site grid items-center gap-10 py-11 md:min-h-[calc(100vh-68px-1.5rem)] md:grid-cols-[1.05fr_0.95fr] md:gap-11 md:py-14">
        <div>
          <span className="eyebrow">Pharma distributor · Palwal, Haryana</span>
          <h1 className="mt-2.5 font-display text-[clamp(2.35rem,5vw,3.65rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-navy-logo">
            Namami Medical <span className="text-accent">Agency</span>
          </h1>
          <p className="mt-2 animate-fade-up text-[1.08rem] font-medium text-[#6b7c8d] [animation-delay:120ms] [animation-fill-mode:both] opacity-0">
            {siteConfig.tagline}
          </p>
          <p className="mt-4 max-w-xl animate-fade-up text-[1.02rem] text-muted [animation-delay:220ms] [animation-fill-mode:both] opacity-0">
            Wholesale medicines, dermatology, pediatric lines, ORS, injectables
            and devices for chemists & clinics — 6,200+ SKUs, GST billing, and
            same-day WhatsApp confirmations from Ekta Nagar, Palwal.
          </p>

          <div className="mt-6 flex animate-fade-up flex-wrap gap-2.5 [animation-delay:320ms] [animation-fill-mode:both] opacity-0">
            <Link href="/products" className="btn btn-primary px-[1.1rem]">
              <IconProducts size={15} />
              Browse Products
              <IconArrow size={14} />
            </Link>
            <Link
              href="/catalog"
              className="btn btn-outline border-[#c5d7e8] hover:border-accent hover:bg-white hover:text-accent"
            >
              <IconList size={15} />
              Search Item List
            </Link>
            <a
              href={siteConfig.whatsapp}
              className="btn btn-outline border-[#c5d7e8] hover:border-accent hover:bg-white hover:text-accent"
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconWhatsApp size={15} />
              Order on WhatsApp
            </a>
          </div>

          <div className="mt-5 grid max-w-xl animate-fade-up grid-cols-1 gap-2.5 sm:grid-cols-3 [animation-delay:420ms] [animation-fill-mode:both] opacity-0">
            {[
              { Icon: IconBox, value: "6,200+", label: "Listed SKUs" },
              { Icon: IconBuilding, value: "160+", label: "Companies" },
              { Icon: IconShield, value: "GST", label: "Registered" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-2 rounded-xl border border-[#e4eef7] bg-white p-2 shadow-[0_10px_28px_rgba(16,56,96,0.06)]"
              >
                <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-accent-soft text-accent">
                  <stat.Icon size={16} />
                </span>
                <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5 bg-white px-2.5 py-1.5">
                  <strong className="text-[0.98rem] font-extrabold tracking-tight text-navy">
                    {stat.value}
                  </strong>
                  <span className="text-[0.72rem] text-muted">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-fade-up [animation-delay:180ms] [animation-fill-mode:both] opacity-0">
          <div
            className="pointer-events-none absolute -right-[4%] -top-[6%] z-0 aspect-square w-[min(92%,420px)] rounded-full bg-[radial-gradient(circle_at_35%_35%,#cfe6fa_0%,#a9d2f3_45%,transparent_72%)]"
            aria-hidden="true"
          />
          <div className="relative z-[1] aspect-[5/4.1] overflow-hidden rounded-[22px] border border-[#e2eef8] bg-white shadow-hero">
            <Link
              href={`/products/${current.id}`}
              className="absolute inset-0 block"
              aria-label={`View ${current.name} details`}
            >
              <Image
                src={current.image || current.thumb || HERO_IMAGE}
                alt={`${current.name} — ${current.category || "Namami Medical Agency"}`}
                fill
                sizes="(max-width: 960px) 92vw, 520px"
                priority
                placeholder={current.blurDataURL ? "blur" : "empty"}
                blurDataURL={current.blurDataURL || HERO_BLUR}
                className="object-cover transition duration-500 hover:scale-[1.02]"
              />
              {/* <div className="absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-2.5 rounded-xl border border-line/95 bg-white/96 px-3.5 py-2.5 shadow-[0_10px_24px_rgba(16,56,96,0.1)] backdrop-blur-sm">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#e8f7ee] text-[#1f9d57]">
                  <IconCheck size={14} />
                </span>
                <div>
                  <strong className="block text-[0.9rem] leading-tight text-navy">
                    {current.name}
                  </strong>
                  <span className="text-xs text-muted">
                    {current.category} · View details
                  </span>
                </div>
              </div> */}
            </Link>
          </div>

          <div className="relative z-[1] mt-3.5 flex items-center gap-2">
            <button
              type="button"
              className="hidden h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border border-[#d7e4f0] bg-white text-navy shadow-[0_4px_12px_rgba(16,56,96,0.06)] hover:border-accent hover:text-accent sm:inline-flex"
              onClick={prev}
              aria-label="Previous product"
            >
              <IconChevronLeft size={16} />
            </button>
            <div
              className="grid min-w-0 flex-1 grid-cols-4 gap-2"
              role="tablist"
              aria-label="Featured stock"
            >
              {slides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  className={`relative aspect-[1.15] overflow-hidden rounded-xl border-2 bg-white shadow-[0_6px_16px_rgba(16,56,96,0.07)] transition hover:-translate-y-0.5 ${
                    i === active ? "border-accent" : "border-transparent"
                  }`}
                  onClick={() => setActive(i)}
                  aria-label={slide.name}
                >
                  <Image
                    src={slide.thumb || slide.image}
                    alt=""
                    width={120}
                    height={100}
                    sizes="120px"
                    placeholder={slide.blurDataURL ? "blur" : "empty"}
                    blurDataURL={slide.blurDataURL}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              className="hidden h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border border-[#d7e4f0] bg-white text-navy shadow-[0_4px_12px_rgba(16,56,96,0.06)] hover:border-accent hover:text-accent sm:inline-flex"
              onClick={next}
              aria-label="Next product"
            >
              <IconChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
