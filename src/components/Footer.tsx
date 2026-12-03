import Link from "next/link";
import { siteConfig } from "~/constants/client/site";

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={`${siteConfig.colors.footer} text-slate-300`}>
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white shadow-sm">
                DF
              </span>
              <span className="text-xl font-bold tracking-tight text-white">
                {siteConfig.companyName}
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              {siteConfig.webpageTagline} Reserve desks, private phone booths,
              and fully equipped meeting rooms in seconds.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="transition-colors hover:text-white"
                >
                  Pricing & Plans
                </Link>
              </li>
              <li>
                <Link
                  href="/account/booking"
                  className="transition-colors hover:text-white"
                >
                  Book a Space
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Account
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/login"
                  className="transition-colors hover:text-white"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/account"
                  className="transition-colors hover:text-white"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/account/billing"
                  className="transition-colors hover:text-white"
                >
                  Billing
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {siteConfig.companyName}. All rights reserved.
          </p>
          <p>Flexible workspaces designed for modern teams.</p>
        </div>
      </div>
    </footer>
  );
};
