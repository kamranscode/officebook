import Link from "next/link";
import { siteConfig } from "~/constants/client/site";

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-ink text-paper">
      <div className="container py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <Link href="/" className="inline-flex items-baseline gap-2.5">
              <span className="font-serif text-3xl tracking-tight text-paper">
                {siteConfig.companyName}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/50">
                WORKSPACES
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/65">
              {siteConfig.webpageTagline} Calm, well-lit rooms available by the
              hour or by monthly membership.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/45">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/75">
              <li>
                <Link href="/" className="transition-colors hover:text-paper">
                  Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="transition-colors hover:text-paper"
                >
                  Membership &amp; Rates
                </Link>
              </li>
              <li>
                <Link
                  href="/account/booking"
                  className="transition-colors hover:text-paper"
                >
                  Reserve a Room
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/45">
              Members
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/75">
              <li>
                <Link
                  href="/login"
                  className="transition-colors hover:text-paper"
                >
                  Member Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/account"
                  className="transition-colors hover:text-paper"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/account/billing"
                  className="transition-colors hover:text-paper"
                >
                  Billing &amp; Plan
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-paper/10 pt-6 font-mono text-xs text-paper/45 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {siteConfig.companyName}
          </p>
          <p>OPEN DAILY · 08:00 – 18:00</p>
        </div>
      </div>
    </footer>
  );
};
