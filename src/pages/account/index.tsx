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

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {session.data?.user.name
              ? `Welcome back, ${session.data.user.name}. View and manage your upcoming bookings.`
              : "View and manage your upcoming bookings."}
          </p>
        </div>
        <Link
          href="/account/booking"
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500"
        >
          + New Booking
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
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
