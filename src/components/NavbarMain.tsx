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
          {/* Left: Mobile Menu + Brand */}
          <div className="flex items-center gap-3">
            <div className="dropdown dropdown-bottom md:hidden">
              <label
                tabIndex={0}
                className="btn btn-ghost btn-square btn-sm text-slate-200"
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
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </label>
              <ul
                tabIndex={0}
                className="menu dropdown-content z-50 mt-3 w-52 rounded-xl border border-slate-200 bg-white p-2 text-slate-800 shadow-xl"
              >
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/pricing">Pricing</Link>
                </li>
                {sessionData && (
                  <>
                    <li>
                      <Link href="/account">Dashboard</Link>
                    </li>
                    <li>
                      <Link href="/account/booking">Book a Space</Link>
                    </li>
                    <li>
                      <Link href="/account/billing">Billing</Link>
                    </li>
                  </>
                )}
              </ul>
            </div>

            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white shadow-sm">
                DF
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                {siteConfig.companyName}
              </span>
            </Link>
          </div>

          {/* Center: Desktop Nav */}
          <nav className="hidden items-center gap-1 md:flex">
            <Link
              href="/"
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive("/")
                  ? "bg-slate-800 text-white"
                  : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
              }`}
            >
              Home
            </Link>
            <Link
              href="/pricing"
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive("/pricing")
                  ? "bg-slate-800 text-white"
                  : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
              }`}
            >
              Pricing
            </Link>
            {sessionData && (
              <>
                <Link
                  href="/account"
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    router.pathname === "/account"
                      ? "bg-slate-800 text-white"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  href="/account/booking"
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive("/account/booking")
                      ? "bg-slate-800 text-white"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  }`}
                >
                  Book a Space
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
                  className="btn btn-ghost btn-circle avatar ring-2 ring-indigo-500/60"
                >
                  <div className="w-9 rounded-full">
                    <img
                      src={
                        sessionData.user.image ??
                        "/static/images/avatar_placeholder.png"
                      }
                      alt={sessionData.user.name ?? "User avatar"}
                    />
                  </div>
                </label>
                <ul
                  tabIndex={0}
                  className="menu dropdown-content z-50 mt-3 w-56 rounded-xl border border-slate-200 bg-white p-2 text-slate-800 shadow-xl"
                >
                  <li className="px-3 py-2">
                    <p className="pointer-events-none truncate text-sm font-semibold text-slate-900">
                      {sessionData.user?.name}
                    </p>
                    <p className="pointer-events-none truncate text-xs text-slate-500">
                      {sessionData.user?.email}
                    </p>
                  </li>
                  <li className="my-1 border-t border-slate-100" />
                  <li>
                    <Link href="/account">Dashboard</Link>
                  </li>
                  <li>
                    <Link href="/account/booking">Book a Space</Link>
                  </li>
                  <li>
                    <Link href="/account/billing">Billing</Link>
                  </li>
                  <li className="my-1 border-t border-slate-100" />
                  <li>
                    <button
                      className="text-rose-600 hover:bg-rose-50"
                      onClick={() => void signOut()}
                    >
                      Sign Out
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500"
                >
                  Sign In
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
