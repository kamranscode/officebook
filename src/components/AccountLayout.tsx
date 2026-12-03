import Link from "next/link";
import type { ReactNode } from "react";
import { useRouter } from "next/router";

interface AccountLayoutProps {
  children: ReactNode;
}

const navItems = [
  { href: "/account", label: "Overview", code: "01" },
  { href: "/account/booking", label: "Book a Room", code: "02" },
  { href: "/account/billing", label: "Membership & Billing", code: "03" },
];

export default function AccountLayout({ children }: AccountLayoutProps) {
  const router = useRouter();

  return (
    <div className="container grid flex-1 gap-10 py-10 md:grid-cols-[220px_1fr]">
      {/* Mobile tabs */}
      <div className="flex gap-2 overflow-x-auto border-b border-hairline pb-3 md:hidden">
        {navItems.map((item) => {
          const active = router.pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-md px-3.5 py-2 text-sm transition-colors ${
                active
                  ? "bg-ink font-medium text-paper"
                  : "border border-hairline bg-surface text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden w-[220px] flex-col md:flex">
        <div className="sticky top-24">
          <p className="mb-3 px-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            Member Portal
          </p>
          <ul className="flex flex-col border-t border-hairline">
            {navItems.map((item) => {
              const active = router.pathname === item.href;
              return (
                <li key={item.href} className="border-b border-hairline">
                  <Link
                    href={item.href}
                    className={`flex items-center justify-between px-2 py-3.5 text-sm transition-colors ${
                      active
                        ? "font-medium text-ink"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`font-mono text-[11px] ${
                        active ? "text-forest" : "text-muted/50"
                      }`}
                    >
                      {active ? "●" : item.code}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>

      <section className="flex min-w-0 flex-col gap-8">{children}</section>
    </div>
  );
}
