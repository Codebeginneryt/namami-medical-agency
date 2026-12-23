"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PageLoader } from "@/components/Loader";
import { useAuth } from "@/lib/auth-context";

function Icon({ children, className = "h-[18px] w-[18px]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {children}
    </svg>
  );
}

const NAV = [
  {
    href: "/admin",
    label: "Overview",
    exact: true,
    icon: (
      <Icon>
        <rect x="3" y="3" width="7" height="9" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="16" width="7" height="5" rx="1.5" />
      </Icon>
    ),
  },
  {
    href: "/admin/products",
    label: "Products",
    icon: (
      <Icon>
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <path d="M3.3 7 12 12l8.7-5" />
        <path d="M12 22V12" />
      </Icon>
    ),
  },
  {
    href: "/admin/item-list",
    label: "Item list",
    icon: (
      <Icon>
        <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
      </Icon>
    ),
  },
  {
    href: "/admin/categories",
    label: "Categories",
    icon: (
      <Icon>
        <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
      </Icon>
    ),
  },
  {
    href: "/admin/stock-history",
    label: "Stock history",
    icon: (
      <Icon>
        <path d="M3 3v18h18" />
        <path d="M7 16l4-4 3 3 5-7" />
      </Icon>
    ),
  },
  {
    href: "/admin/activity",
    label: "Activity",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </Icon>
    ),
  },
  {
    href: "/admin/account",
    label: "Account",
    icon: (
      <Icon>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
      </Icon>
    ),
  },
];

function navActive(pathname, item) {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function pageTitle(pathname) {
  const hit = NAV.find((item) => navActive(pathname, item));
  return hit?.label || "Admin";
}

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { admin, loading, isAuthenticated, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const isPublicAdmin =
    pathname === "/admin/login" ||
    pathname.startsWith("/admin/login/") ||
    pathname === "/admin/reset-password" ||
    pathname.startsWith("/admin/reset-password/");

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (loading || isPublicAdmin) return;
    if (!isAuthenticated) {
      router.replace(`/admin/login?next=${encodeURIComponent(pathname || "/admin")}`);
    }
  }, [loading, isAuthenticated, isPublicAdmin, pathname, router]);

  useEffect(() => {
    if (!loading && isPublicAdmin && isAuthenticated && pathname.startsWith("/admin/login")) {
      router.replace("/admin");
    }
  }, [loading, isPublicAdmin, isAuthenticated, pathname, router]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  async function onLogout() {
    await logout();
    router.replace("/admin/login");
  }

  if (isPublicAdmin) {
    return <div className="min-h-screen bg-wash">{children}</div>;
  }

  if (loading) {
    return <PageLoader label="Loading admin…" />;
  }

  if (!isAuthenticated) {
    return <PageLoader label="Redirecting to login…" />;
  }

  const initials = (admin?.name || "A")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[#edf2f7] text-ink">
      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-3 border-b border-white/10 bg-navy-deep px-4 text-white lg:hidden">
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition hover:bg-white/15"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        >
          <Icon className="h-5 w-5">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </Icon>
        </button>
        <div className="min-w-0 text-center">
          <p className="truncate text-[11px] font-bold uppercase tracking-[0.14em] text-white/55">
            Inventory admin
          </p>
          <p className="truncate font-display text-sm font-bold">{pageTitle(pathname)}</p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex h-10 items-center rounded-xl bg-white/10 px-3 text-xs font-bold transition hover:bg-white/15"
        >
          Logout
        </button>
      </header>

      <div className="lg:flex lg:min-h-screen">
        {/* Overlay */}
        {open ? (
          <button
            type="button"
            className="fixed inset-0 z-40 bg-navy-deep/50 backdrop-blur-[2px] lg:hidden"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
        ) : null}

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col bg-navy-deep text-white shadow-[8px_0_40px_rgba(7,27,48,0.35)] transition-transform duration-300 lg:static lg:z-0 lg:translate-x-0 lg:shadow-none ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-5">
            <Link href="/admin" className="inline-flex rounded-xl bg-white px-2.5 py-2">
              <Image
                src="/images/logo-h56.png"
                alt="Namami Medical Agency"
                width={128}
                height={44}
                className="h-9 w-auto"
                priority
              />
            </Link>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 lg:hidden"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <Icon className="h-4 w-4">
                <path d="M6 6l12 12M18 6L6 18" />
              </Icon>
            </button>
          </div>

          <div className="px-4 pb-3 pt-5">
            <p className="px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
              Main menu
            </p>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4" aria-label="Admin">
            {NAV.map((item) => {
              const active = navActive(pathname, item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.92rem] font-semibold transition ${
                    active
                      ? "bg-accent text-white shadow-[0_8px_20px_rgba(30,136,229,0.35)]"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span
                    className={`grid h-8 w-8 place-items-center rounded-lg transition ${
                      active
                        ? "bg-white/20"
                        : "bg-white/5 text-white/60 group-hover:bg-white/10 group-hover:text-white"
                    }`}
                  >
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-white/10 p-4">
            <div className="mb-3 flex items-center gap-3 rounded-xl bg-white/5 px-3 py-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-sm font-bold text-white">
                {initials}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  {admin?.name || "Admin"}
                </p>
                <p className="truncate text-[11px] uppercase tracking-wide text-white/45">
                  {admin?.role || "Staff"}
                </p>
              </div>
            </div>
            <Link
              href="/"
              className="mb-2 flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/65 transition hover:bg-white/10 hover:text-white"
            >
              <Icon className="h-4 w-4">
                <path d="M15 3h6v6M21 3l-9 9M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
              </Icon>
              View public site
            </Link>
            <button
              type="button"
              onClick={onLogout}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-white/65 transition hover:bg-white/10 hover:text-white"
            >
              <Icon className="h-4 w-4">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
              </Icon>
              Logout
            </button>
          </div>
        </aside>

        {/* Main column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 hidden h-[72px] items-center justify-between gap-4 border-b border-[#d5e0eb] bg-white/90 px-6 backdrop-blur-md lg:flex xl:px-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                Inventory admin
              </p>
              <h1 className="font-display text-xl font-bold tracking-tight text-navy">
                {pageTitle(pathname)}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-3 rounded-2xl border border-line bg-[#f7fafc] px-3 py-2 xl:flex">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-navy text-xs font-bold text-white">
                  {initials}
                </span>
                <div className="pr-1 text-right">
                  <p className="text-sm font-semibold text-navy">{admin?.name}</p>
                  <p className="text-[11px] uppercase tracking-wide text-muted">
                    {admin?.role}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={onLogout}
              >
                Logout
              </button>
            </div>
          </header>

          <main className="flex-1 px-4 py-5 sm:px-5 md:px-6 lg:px-8 lg:py-7">
            <div className="mx-auto w-full max-w-[1180px]">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
