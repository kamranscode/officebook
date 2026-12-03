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
        <title>{siteConfig.companyName} — Quiet Architectural Workspaces</title>
        <meta name="description" content={siteConfig.webpageTagline} />
        <meta property="og:title" content={siteConfig.companyName} />
        <meta property="og:description" content={siteConfig.webpageTagline} />
        <meta property="og:image" content={siteConfig.webImg} />
        <meta property="og:url" content={siteConfig.webUrl} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Editorial Hero */}
      <section className="w-full border-b border-hairline bg-paper">
        <div className="container py-14 lg:py-20">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-forest">
                Workspace Reservations · Hourly &amp; Monthly
              </p>
              <h1 className="mt-4 font-serif text-5xl leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-[4.5rem]">
                A quieter kind of office,{" "}
                <span className="italic text-forest">ready when you are.</span>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Book acoustic phone booths, sunlit desks, and presentation-ready
                meeting rooms without leases or front-desk friction.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={session ? "/account/booking" : "/login"}
                  className="inline-flex items-center justify-center rounded-md bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-forest"
                >
                  {session ? "Reserve a Room" : "Sign In to Book"}
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center rounded-md border border-hairline bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/40"
                >
                  View Rates
                </Link>
              </div>
            </div>
          </div>

          {/* Full-width Framed Studio Photograph */}
          <div className="mt-12 overflow-hidden rounded-lg border border-hairline bg-surface">
            <div className="relative h-[320px] w-full sm:h-[440px] lg:h-[520px]">
              <img
                src={siteConfig.imgUrls.conferenceRoom}
                alt="DeskFlow main conference room"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 divide-x divide-y divide-hairline border-t border-hairline bg-surface sm:grid-cols-4 sm:divide-y-0">
              <div className="px-5 py-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Hours
                </p>
                <p className="mt-1 font-mono text-sm font-medium text-ink">
                  08:00 – 18:00
                </p>
              </div>
              <div className="px-5 py-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Booking Slots
                </p>
                <p className="mt-1 font-mono text-sm font-medium text-ink">
                  30 &amp; 60 min
                </p>
              </div>
              <div className="px-5 py-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Cancellation
                </p>
                <p className="mt-1 font-mono text-sm font-medium text-ink">
                  Free up to 48h
                </p>
              </div>
              <div className="px-5 py-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Starting From
                </p>
                <p className="mt-1 font-mono text-sm font-medium text-ink">
                  £0 / mo FlexPay
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Spaces Index */}
      <section className="container py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              01 / The Spaces
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
              Rooms designed for the work at hand
            </h2>
          </div>
          <Link
            href="/account/booking"
            className="font-mono text-xs uppercase tracking-[0.14em] text-forest underline underline-offset-4 hover:text-ink"
          >
            Check live availability &rarr;
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <CardOfferings
            meta="UP TO 12 GUESTS · 60 MIN SLOTS"
            title="Conference Room"
            text="Natural light, long oak table, 4K display, and quiet acoustics for client reviews and team planning."
            image={siteConfig.imgUrls.conferenceRoom}
          />
          <CardOfferings
            meta="1 PERSON · 30 MIN SLOTS"
            title="Acoustic Phone Booths"
            text="Sound-insulated private booths with ventilation, desk lamp, and studio lighting for uninterrupted calls."
            image={siteConfig.imgUrls.conferenceRoom}
          />
          <CardOfferings
            meta="OPEN SEATING · DAILY ACCESS"
            title="Communal Desk Hall"
            text="Calm shared tables, reliable gigabit fiber, power at every seat, and freshly brewed coffee all day."
            image={siteConfig.imgUrls.businessPeople}
          />
        </div>
      </section>

      {/* Editorial Split Feature */}
      <section className="w-full border-t border-hairline bg-surface py-20">
        <div className="container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-hairline">
                <img
                  src={siteConfig.imgUrls.businessPeople}
                  alt="Members working together"
                  className="h-[340px] w-full object-cover sm:h-[420px]"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                02 / Membership &amp; Billing
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
                Pay only for the hours you book, or unlock unlimited access.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Start with FlexPay at £0/month and pay per room session, or move
                to a flat monthly membership whenever your schedule fills up.
                Everything is managed cleanly through Stripe.
              </p>

              <dl className="mt-8 divide-y divide-hairline border-y border-hairline">
                <div className="flex items-baseline justify-between py-3.5 text-sm">
                  <dt className="font-medium text-ink">Instant confirmation</dt>
                  <dd className="font-mono text-xs text-muted">
                    Live calendar conflict protection
                  </dd>
                </div>
                <div className="flex items-baseline justify-between py-3.5 text-sm">
                  <dt className="font-medium text-ink">
                    Switch tiers anytime
                  </dt>
                  <dd className="font-mono text-xs text-muted">
                    Prorated via Stripe Billing Portal
                  </dd>
                </div>
                <div className="flex items-baseline justify-between py-3.5 text-sm">
                  <dt className="font-medium text-ink">Automatic refunds</dt>
                  <dd className="font-mono text-xs text-muted">
                    Cancel 48h+ before start time
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex items-center gap-4">
                <Link
                  href="/pricing"
                  className="rounded-md bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-forest"
                >
                  Compare Plans
                </Link>
                <Link
                  href={session ? "/account/booking" : "/login"}
                  className="text-sm font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
                >
                  {session ? "Go to Calendar" : "Create Free Account"}
                </Link>
              </div>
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
