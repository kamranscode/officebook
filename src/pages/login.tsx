import Head from "next/head";
import Link from "next/link";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { type ReactElement, useEffect } from "react";
import RootLayout from "~/components/RootLayout";
import { siteConfig } from "~/constants/client/site";
import { type NextPageWithLayout } from "./_app";

const Login: NextPageWithLayout = () => {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) {
      void router.replace("/account");
    }
  }, [session, router]);

  return (
    <>
      <Head>
        <title>Sign In — {siteConfig.companyName}</title>
        <meta
          name="description"
          content={`Sign in to your ${siteConfig.companyName} account`}
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="container flex flex-1 items-center justify-center py-16">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-base font-bold text-white shadow-sm">
              DF
            </span>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
              Welcome to {siteConfig.companyName}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Sign in to book rooms, manage reservations, and update your
              membership.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => void signIn("google", { callbackUrl: "/account" })}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:bg-slate-50"
            >
              Continue with Google
            </button>

            <button
              type="button"
              onClick={() => void signIn("github", { callbackUrl: "/account" })}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800"
            >
              Continue with GitHub
            </button>

            <button
              type="button"
              onClick={() =>
                void signIn("discord", { callbackUrl: "/account" })
              }
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500"
            >
              Continue with Discord
            </button>
          </div>

          <div className="mt-6 text-center text-xs text-slate-500">
            <Link
              href="/"
              className="font-medium text-indigo-600 hover:text-indigo-500"
            >
              &larr; Back to Home
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

Login.getLayout = function getLayout(page: ReactElement) {
  return <RootLayout>{page}</RootLayout>;
};

export default Login;
