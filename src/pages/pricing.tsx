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
        <title>Pricing — {siteConfig.companyName}</title>
        <meta
          name="description"
          content={`Flexible workspace pricing plans for ${siteConfig.companyName}`}
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Header Banner */}
      <section className="w-full bg-slate-950 py-16 text-white">
        <div className="container text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-400">
            Pricing Plans
          </p>
          <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Simple, transparent pricing for every work style
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Start free with FlexPay and pay only for the rooms you book, or
            unlock unlimited access with a monthly membership. Upgrade or cancel
            anytime.
          </p>
        </div>
      </section>

      {/* Featured Pro Plan */}
      <section className="container -mt-8 pb-12">
        <div className="mx-auto max-w-md">
          <CardProduct data={cardsConfig.pro} featured={true} />
        </div>
      </section>

      {/* All Other Plans */}
      <section className="container pb-20">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Tailored plans for every team &amp; budget
          </h2>
          <p className="mt-2 text-slate-600">
            Choose the exact mix of workspace access you need.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <CardProduct data={cardsConfig.conference} />
          <CardProduct data={cardsConfig.phone} />
          <CardProduct data={cardsConfig.basic} />
          <CardProduct data={cardsConfig.flexpay} />
        </div>

        <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <h3 className="text-lg font-bold text-slate-900">
            Flexible cancellations &amp; instant plan switching
          </h3>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
            All monthly memberships are billed through Stripe and can be
            upgraded, downgraded, or cancelled directly from your Billing
            dashboard. Individual bookings cancelled more than 48 hours before
            start time are automatically refunded.
          </p>
        </div>
      </section>
    </div>
  );
};

Pricing.getLayout = function getLayout(page: ReactElement) {
  return <RootLayout>{page}</RootLayout>;
};

export default Pricing;
