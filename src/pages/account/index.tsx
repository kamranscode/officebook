import RootLayout from "~/components/RootLayout";
import AccountLayout from "~/components/AccountLayout";
import { type NextPageWithLayout } from "../_app";
import { type ReactElement } from "react";
import { type GetServerSidePropsContext } from "next";
import { getServerAuthSession } from "~/server/auth";
import { UserBookings } from "~/components/UserBookings";
import { useSession } from "next-auth/react";
import Head from "next/head";
import Link from "next/link";
import { siteConfig } from "~/constants/client/site";

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  const session = await getServerAuthSession(ctx);

  if (!session) {
    return {
      redirect: {
        destination: "/login",
        permanent: false,
      },
    };
  }

  return {
    props: {},
  };
}

const Account: NextPageWithLayout = () => {
  const session = useSession();

  return (
    <>
      <Head>
        <title>Dashboard — {siteConfig.companyName}</title>
        <meta
          name="description"
          content={`Manage your workspace bookings on ${siteConfig.companyName}`}
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-forest">
            Member Overview
          </p>
          <h1 className="mt-1 font-serif text-4xl tracking-tight text-ink">
            {session.data?.user.name
              ? `Welcome back, ${session.data.user.name}`
              : "Your Bookings"}
          </h1>
          <p className="mt-1 text-sm text-muted">
            Review upcoming room reservations or schedule a new slot.
          </p>
        </div>
        <Link
          href="/account/booking"
          className="inline-flex items-center justify-center rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-forest"
        >
          New Booking
        </Link>
      </div>

      <div className="rounded-lg border border-hairline bg-surface p-6">
        <UserBookings />
      </div>
    </>
  );
};

Account.getLayout = function getLayout(page: ReactElement) {
  return (
    <RootLayout>
      <AccountLayout>{page}</AccountLayout>
    </RootLayout>
  );
};

export default Account;
