"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";

const NAV = [
  { href: "/admin", label: "Overview", exact: true },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/item-list", label: "Item list" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/stock-history", label: "Stock history" },
  { href: "/admin/activity", label: "Activity" },
  { href: "/admin/account", label: "Account" },
];

function navActive(pathname, item) {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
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

  async function onLogout() {
    await logout();
    router.replace("/admin/login");
  }

  if (isPublicAdmin) {
    return <div className="min-h-screen bg-wash">{children}</div>;
  }

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-wash text-muted">
        Loading admin…
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="grid min-h-screen place-items-center bg-wash text-muted">
        Redirecting to login…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-wash text-ink">
      <div className="flex min-h-screen">
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-64 border-r border-line bg-white shadow-soft transition-transform md:static md:translate-x-0 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-[68px] items-center gap-3 border-b border-line px-5">
            <Link href="/admin" className="flex items-center gap-2">
              <Image
                src="/images/logo-h56.png"
                alt="Namami Medical Agency"
                width={120}
                height={42}
                className="h-9 w-auto"
              />
            </Link>
          </div>
          <div className="px-4 py-4">
            <p className="eyebrow mb-3">Admin</p>
            <nav className="flex flex-col gap-1" aria-label="Admin">
              {NAV.map((item) => {
                const active = navActive(pathname, item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-[10px] px-3 py-2.5 text-[0.9rem] font-semibold transition ${
                      active
                        ? "bg-navy text-white"
                        : "text-muted hover:bg-soft hover:text-navy"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="absolute bottom-0 left-0 right-0 border-t border-line p-4">
            <Link href="/" className="text-sm font-semibold text-accent hover:underline">
              ← View public site
            </Link>
          </div>
        </aside>

        {open ? (
          <button
            type="button"
            className="fixed inset-0 z-30 bg-navy/40 md:hidden"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between gap-3 border-b border-line bg-white/95 px-4 backdrop-blur md:px-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="btn btn-outline btn-sm md:hidden"
                onClick={() => setOpen(true)}
              >
                Menu
              </button>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  Inventory admin
                </p>
                <p className="font-display text-lg font-bold tracking-tight text-navy">
                  Namami Medical Agency
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-navy">{admin?.name}</p>
                <p className="text-xs text-muted">{admin?.role}</p>
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={onLogout}>
                Logout
              </button>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
