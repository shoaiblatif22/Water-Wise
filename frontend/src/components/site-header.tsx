"use client";

import { CloseButton, Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { cx } from "@/lib/cx";
import { LogoMark } from "./logo";

interface NavItem {
  href: string;
  label: string;
  isCurrent: (pathname: string) => boolean;
}

export const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    label: "Bathing waters",
    isCurrent: (pathname) => pathname === "/" || pathname.startsWith("/bathing-waters"),
  },
  {
    href: "/resources",
    label: "Resources",
    isCurrent: (pathname) => pathname.startsWith("/resources"),
  },
];

/**
 * The pathname of a dynamic route isn't known while prerendering, so the header
 * first renders without a highlighted link and fills it in once the path is known.
 */
export function SiteHeader() {
  return (
    <Suspense fallback={<Header pathname={null} />}>
      <HeaderForCurrentPath />
    </Suspense>
  );
}

function HeaderForCurrentPath() {
  return <Header pathname={usePathname()} />;
}

function Header({ pathname }: { pathname: string | null }) {
  const current = (item: NavItem) => pathname !== null && item.isCurrent(pathname);

  return (
    <Disclosure as="header" className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
        >
          <LogoMark className="size-9" />
          <span className="text-lg font-semibold tracking-tight text-slate-900">Wild Waters</span>
        </Link>

        <ul className="hidden items-center gap-1 sm:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current(item) ? "page" : undefined}
                className={cx(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-sky-600",
                  current(item) ? "bg-sky-50 text-sky-800" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <DisclosureButton className="group inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-sky-600 sm:hidden">
          <span className="sr-only">Toggle main menu</span>
          <Bars3Icon aria-hidden="true" className="size-6 group-data-open:hidden" />
          <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
        </DisclosureButton>
      </nav>

      <DisclosurePanel className="border-t border-slate-200 sm:hidden">
        <ul className="space-y-1 px-4 py-3">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <CloseButton
                as={Link}
                href={item.href}
                aria-current={current(item) ? "page" : undefined}
                className={cx(
                  "block rounded-lg px-3 py-2 text-base font-medium",
                  current(item) ? "bg-sky-50 text-sky-800" : "text-slate-700 hover:bg-slate-100",
                )}
              >
                {item.label}
              </CloseButton>
            </li>
          ))}
        </ul>
      </DisclosurePanel>
    </Disclosure>
  );
}
