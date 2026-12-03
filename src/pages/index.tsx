import Head from "next/head";
import Link from "next/link";
import { type NextPageWithLayout } from "./_app";
import { type ReactElement } from "react";
import RootLayout from "~/components/RootLayout";
import { type GetServerSidePropsContext } from "next";
import { getServerAuthSession } from "~/server/auth";
import { siteConfig } from "~/constants/client/site";
import { CardOfferings } from "~/components/CardOfferings";
import { useSession } from "next-auth/react";

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  try {
    const session = await getServerAuthSession(ctx);
    return {
      props: { session },
    };
  } catch {
    return {
      props: { session: null },
    };
  }
}

const Home: NextPageWithLayout = () => {
  const { data: session } = useSession();

  return (
    <>
      <Head>
        <title>{siteConfig.companyName} — Flexible Workspace Booking</title>
        <meta name="description" content={siteConfig.webpageTagline} />
        <meta property="og:title" content={siteConfig.companyName} />
        <meta property="og:description" content={siteConfig.webpageTagline} />
        <meta property="og:image" content={siteConfig.webImg} />
        <meta property="og:url" content={siteConfig.webUrl} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Hero Section */}
      <section className="w-full bg-slate-950 text-white">
        <div className="container py-16 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                On-Demand Office Spaces
              </span>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Workspaces built for{" "}
                <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
                  deep focus
                </span>{" "}
                &amp; great meetings.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Book communal desks, acoustic phone booths, and executive
                conference rooms in seconds. Flexible monthly memberships or
                pay-as-you-go—no long-term leases.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={session ? "/account/booking" : "/login"}
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-500"
                >
                  {session ? "Book a Space Now" : "Get Started"}
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-6 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800"
                >
                  View Membership Plans
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-800 pt-8">
                <div>
                  <p className="text-2xl font-bold text-white">24/7</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Keyless access
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">1 Gbps</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Fiber connectivity
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">48h</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Free cancellation
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-2 shadow-2xl">
                <img
                  src={siteConfig.imgUrls.conferenceRoom}
                  alt="Modern conference room"
                  className="h-[340px] w-full rounded-xl object-cover sm:h-[420px]"
                />
                <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/10 bg-slate-950/85 p-4 backdrop-blur">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Instant Room Availability
                      </p>
                      <p className="text-xs text-slate-400">
                        Real-time calendar sync &amp; Stripe checkout
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                      Open Today
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spaces Grid */}
      <section className="container py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Spaces
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Find the right space for every part of your workday
          </h2>
          <p className="mt-3 text-slate-600">
            Whether you need a quiet pod for a client call or a sunlit boardroom
            for a team workshop, reserve it in a couple of clicks.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <CardOfferings
            badge="Hot Desk"
            title="Communal Workspace"
            text="Ergonomic seating, natural light, fast Wi-Fi, and unlimited specialty coffee for everyday focus."
            image={siteConfig.imgUrls.businessPeople}
          />
          <CardOfferings
            badge="Up to 12"
            title="Conference Rooms"
            text="Presentation-ready meeting rooms equipped with 4K displays, whiteboards, and video conferencing."
            image={siteConfig.imgUrls.conferenceRoom}
          />
          <CardOfferings
            badge="Private"
            title="Acoustic Phone Booths"
            text="Sound-insulated pods built for crisp video calls, interviews, and distraction-free sprints."
            image={siteConfig.imgUrls.conferenceRoom}
          />
          <CardOfferings
            badge="Custom"
            title="Flexible Memberships"
            text="Combine monthly desk access with room credits, or pay only when you book with FlexPay."
            image={siteConfig.imgUrls.businessPeople}
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="w-full border-y border-slate-200 bg-white py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              How It Works
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              From sign-in to desk in under a minute
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Create your account",
                desc: "Sign in securely with Google, GitHub, or Discord—no lengthy onboarding forms required.",
              },
              {
                step: "02",
                title: "Choose a plan or FlexPay",
                desc: "Pick a monthly membership for unlimited bookings, or start on FlexPay and pay per session.",
              },
              {
                step: "03",
                title: "Reserve & walk in",
                desc: "Select your room, date, and time slot from the live calendar with instant confirmation.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-shadow hover:shadow-md"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Highlight */}
      <section className="container py-20">
        <div className="grid grid-cols-1 items-center gap-12 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-6">
            <img
              src={siteConfig.imgUrls.businessPeople}
              alt="Team collaborating in workspace"
              className="h-[300px] w-full rounded-2xl object-cover shadow-md sm:h-[360px]"
            />
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Built for Teams &amp; Solo Builders
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Transparent billing and effortless cancellations
            </h2>
            <p className="mt-4 text-slate-600">
              Manage your active bookings, switch membership tiers anytime, and
              receive automatic refunds on eligible individual bookings
              cancelled more than 48 hours ahead.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex items-center gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  ✓
                </span>
                Real-time conflict prevention on every room slot
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  ✓
                </span>
                Self-serve Stripe billing portal &amp; instant plan upgrades
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  ✓
                </span>
                Resume interrupted checkout sessions seamlessly
              </li>
            </ul>
            <div className="mt-8">
              <Link
                href="/pricing"
                className="inline-flex items-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Compare All Plans &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

Home.getLayout = function getLayout(page: ReactElement) {
  return <RootLayout>{page}</RootLayout>;
};

export default Home;
