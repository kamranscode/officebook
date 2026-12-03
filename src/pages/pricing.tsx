import Head from "next/head";
import { type NextPageWithLayout } from "./_app";
import { type ReactElement } from "react";
import RootLayout from "~/components/RootLayout";
import { siteConfig } from "~/constants/client/site";
import { CardProduct } from "~/components/CardProduct";
import { cardsConfig } from "~/constants/client/cards";

const Pricing: NextPageWithLayout = () => {
  return (
    <div className="w-full">
      <Head>
        <title>Membership &amp; Rates — {siteConfig.companyName}</title>
        <meta
          name="description"
          content={`Workspace memberships and hourly rates for ${siteConfig.companyName}`}
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Editorial Header */}
      <section className="w-full border-b border-hairline bg-paper py-16">
        <div className="container">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-forest">
            Membership &amp; Rates
          </p>
          <div className="mt-3 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <h1 className="font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl lg:col-span-7">
              Straightforward plans,{" "}
              <span className="italic text-forest">zero long-term leases.</span>
            </h1>
            <p className="text-sm leading-relaxed text-muted sm:text-base lg:col-span-5">
              Start free with FlexPay and pay only for individual bookings, or
              choose a monthly tier for unlimited room and desk access.
            </p>
          </div>
        </div>
      </section>

      {/* Primary Tiers */}
      <section className="container py-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <CardProduct data={cardsConfig.pro} featured={true} />
          <CardProduct data={cardsConfig.conference} />
          <CardProduct data={cardsConfig.phone} />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <CardProduct data={cardsConfig.basic} />
          <CardProduct data={cardsConfig.flexpay} />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-hairline pt-10 md:grid-cols-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Billing
            </p>
            <p className="mt-2 text-sm text-ink">
              All memberships renew monthly via Stripe. Upgrade, downgrade, or
              cancel directly from your Billing portal.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Cancellations
            </p>
            <p className="mt-2 text-sm text-ink">
              Individual FlexPay room bookings cancelled more than 48 hours
              before the start time are automatically refunded.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Access
            </p>
            <p className="mt-2 text-sm text-ink">
              Rooms are open daily from 08:00 to 18:00 with real-time calendar
              availability and instant confirmation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

Pricing.getLayout = function getLayout(page: ReactElement) {
  return <RootLayout>{page}</RootLayout>;
};

export default Pricing;
