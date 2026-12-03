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
          content={`Sign in to your ${siteConfig.companyName} member account`}
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="container flex flex-1 items-center justify-center py-12 lg:py-16">
        <div className="grid w-full max-w-4xl overflow-hidden rounded-lg border border-hairline bg-surface md:grid-cols-12">
          {/* Left architectural photo */}
          <div className="relative hidden md:col-span-6 md:block">
            <img
              src={siteConfig.imgUrls.conferenceRoom}
              alt="DeskFlow studio"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-ink/35" />
            <div className="absolute bottom-6 left-6 right-6 text-paper">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/80">
                Member Portal
              </p>
              <p className="mt-2 font-serif text-2xl leading-snug">
                Reserve rooms, manage bookings, and adjust your plan in one
                place.
              </p>
            </div>
          </div>

          {/* Right sign-in panel */}
          <div className="flex flex-col justify-center p-8 sm:p-10 md:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-forest">
              {siteConfig.companyName}
            </p>
            <h1 className="mt-2 font-serif text-3xl tracking-tight text-ink">
              Sign in to your account
            </h1>
            <p className="mt-2 text-sm text-muted">
              Use your Google or GitHub account to continue.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                onClick={() =>
                  void signIn("google", { callbackUrl: "/account" })
                }
                className="flex w-full items-center justify-center gap-3 rounded-md border border-hairline bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-paper"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                  />
                  <path
                    fill="#34A853"
                    d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                  />
                </svg>
                Continue with Google
              </button>

              <button
                type="button"
                onClick={() =>
                  void signIn("github", { callbackUrl: "/account" })
                }
                className="flex w-full items-center justify-center gap-3 rounded-md bg-ink px-4 py-3 text-sm font-medium text-paper transition-colors hover:bg-forest"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                Continue with GitHub
              </button>
            </div>

            <div className="mt-8 border-t border-hairline pt-6 text-xs text-muted">
              <Link href="/" className="hover:text-ink">
                &larr; Return to overview
              </Link>
            </div>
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
