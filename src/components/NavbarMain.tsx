import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/router";
import { siteConfig } from "~/constants/client/site";

export const NavbarMain: React.FC = () => {
  const { data: sessionData } = useSession();
  const router = useRouter();

  const isActive = (path: string) =>
    path === "/" ? router.pathname === "/" : router.pathname.startsWith(path);

  return (
    <header className={`sticky top-0 z-40 ${siteConfig.colors.nav}`}>
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Mobile menu + Wordmark */}
          <div className="flex items-center gap-3">
            <div className="dropdown dropdown-bottom md:hidden">
              <label
                tabIndex={0}
                className="btn btn-ghost btn-square btn-sm text-ink"
                aria-label="Open menu"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 7h16M4 12h16M4 17h16"
                  />
                </svg>
              </label>
              <ul
                tabIndex={0}
                className="menu dropdown-content z-50 mt-3 w-52 rounded-lg border border-hairline bg-surface p-2 text-ink shadow-lg"
              >
                <li>
                  <Link href="/">Overview</Link>
                </li>
                <li>
                  <Link href="/pricing">Membership</Link>
                </li>
                {sessionData && (
                  <>
                    <li>
                      <Link href="/account">Dashboard</Link>
                    </li>
                    <li>
                      <Link href="/account/booking">Book a Room</Link>
                    </li>
                    <li>
                      <Link href="/account/billing">Billing</Link>
                    </li>
                  </>
                )}
              </ul>
            </div>

            <Link
              href="/"
              className="flex items-baseline gap-2 text-ink transition-opacity hover:opacity-80"
            >
              <span className="font-serif text-2xl tracking-tight">
                {siteConfig.companyName}
              </span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:inline">
                WORKSPACES
              </span>
            </Link>
          </div>

          {/* Center: Clean Editorial Nav */}
          <nav className="hidden items-center gap-8 md:flex">
            <Link
              href="/"
              className={`text-sm transition-colors ${
                isActive("/")
                  ? "font-medium text-ink underline decoration-forest decoration-2 underline-offset-8"
                  : "text-muted hover:text-ink"
              }`}
            >
              Overview
            </Link>
            <Link
              href="/pricing"
              className={`text-sm transition-colors ${
                isActive("/pricing")
                  ? "font-medium text-ink underline decoration-forest decoration-2 underline-offset-8"
                  : "text-muted hover:text-ink"
              }`}
            >
              Membership
            </Link>
            {sessionData && (
              <>
                <Link
                  href="/account"
                  className={`text-sm transition-colors ${
                    router.pathname === "/account"
                      ? "font-medium text-ink underline decoration-forest decoration-2 underline-offset-8"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  href="/account/booking"
                  className={`text-sm transition-colors ${
                    isActive("/account/booking")
                      ? "font-medium text-ink underline decoration-forest decoration-2 underline-offset-8"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  Book a Room
                </Link>
              </>
            )}
          </nav>

          {/* Right: Auth / Profile */}
          <div className="flex items-center gap-3">
            {sessionData ? (
              <div className="dropdown dropdown-end">
                <label
                  tabIndex={0}
                  className="flex cursor-pointer items-center gap-2.5 rounded-full border border-hairline bg-surface py-1 pl-1 pr-3 transition-colors hover:border-ink/30"
                >
                  <img
                    src={
                      sessionData.user.image ??
                      "/static/images/avatar_placeholder.png"
                    }
                    alt={sessionData.user.name ?? "User avatar"}
                    className="h-7 w-7 rounded-full object-cover"
                  />
                  <span className="hidden max-w-[110px] truncate text-xs font-medium text-ink sm:inline">
                    {sessionData.user.name ?? "Account"}
                  </span>
                </label>
                <ul
                  tabIndex={0}
                  className="menu dropdown-content z-50 mt-2 w-56 rounded-lg border border-hairline bg-surface p-2 text-ink shadow-xl"
                >
                  <li className="px-3 py-2">
                    <p className="pointer-events-none truncate text-sm font-medium text-ink">
                      {sessionData.user?.name}
                    </p>
                    <p className="pointer-events-none truncate text-xs text-muted">
                      {sessionData.user?.email}
                    </p>
                  </li>
                  <li className="my-1 border-t border-hairline" />
                  <li>
                    <Link href="/account">Dashboard</Link>
                  </li>
                  <li>
                    <Link href="/account/booking">Book a Room</Link>
                  </li>
                  <li>
                    <Link href="/account/billing">Billing</Link>
                  </li>
                  <li className="my-1 border-t border-hairline" />
                  <li>
                    <button
                      className="text-clay hover:bg-paper"
                      onClick={() => void signOut()}
                    >
                      Sign Out
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  href="/login"
                  className="text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  Sign in
                </Link>
                <Link
                  href="/pricing"
                  className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-forest"
                >
                  Book a desk
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
