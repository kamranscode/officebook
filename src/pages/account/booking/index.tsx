import { type GetServerSidePropsContext } from "next";
import { type ReactElement, useEffect, useRef } from "react";
import AccountLayout from "~/components/AccountLayout";
import { Booking } from "~/components/Booking";
import RootLayout from "~/components/RootLayout";
import { type NextPageWithLayout } from "~/pages/_app";
import { getServerAuthSession } from "~/server/auth";
import { useRouter } from "next/router";
import { useErrorToast, useInfoToast, useSuccessToast } from "~/components/ToastContext";
import { prisma } from "~/server/db";
import { stripe } from "~/server/stripe/stripeClient";
import { createStripeSessionResume, forceStripeSessionExpire } from "~/server/stripe/stripeServerSideHandlers";
import Link from "next/link";
import Head from "next/head";
import { siteConfig } from "~/constants/client/site";


export async function getServerSideProps(ctx: GetServerSidePropsContext) {
    const session = await getServerAuthSession(ctx);
    if (!session) {
        return {
            redirect: {
                destination: "/",
                permanent: false,
            },
        };
    }

    const status = ctx.query?.status;

    if (status === "success") {
        return {
            redirect: {
                destination: "/account/booking?status=success_completed",
                permanent: false,
            },
        };
    }
    if (status === "canceled") {
        await forceStripeSessionExpire({ session, prisma, stripe});
        return {
            redirect: {
                destination: "/account/booking?status=cancellation_completed",
                permanent: false,
            },
        };
    }

    const result = await createStripeSessionResume({session, prisma, stripe});
    return {
        props: result,
    };
}

interface BookingPageProps {
    url?: undefined | null | string;
    cancelUrl?: undefined | null | string;
}
const BookingPage: NextPageWithLayout<BookingPageProps> = (props) => {
    const { url, cancelUrl } = props;
    const toastSuccess = useSuccessToast();
    const toastError = useErrorToast();
    const toastInfo = useInfoToast();
    const router = useRouter();
    const { status = "default" } = router.query;
    const effectCalled = useRef<boolean>(false);

    useEffect(() => {
        if (effectCalled.current) return;
        if (status === "success_completed") {
            toastSuccess("Payment successful! Your booking has been made!")
            effectCalled.current = true;
        }
        if (status === "cancellation_completed") {
            toastInfo("Your booking was successfully cancelled.")
            effectCalled.current = true;
        }
    }, [status, toastSuccess, toastInfo])

    // TODO create seperate component for below
    if (url && cancelUrl) {
        return(
            <>  
                <Head>
                    <title>Complete Booking?</title>
                    <meta name="description" content={`Booking for ${siteConfig.companyName}`}/>
                    <link rel="icon" href="/favicon.ico" />
                </Head>
                <div className="flex w-full flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-white p-8 shadow-sm">
                    <p className="text-xl font-semibold text-slate-900">Pending Booking Session</p>
                    <p className="text-sm text-slate-500">You have an unfinished checkout session. Resume or cancel it below.</p>
                    <div className="flex gap-3">
                      <Link href={url}><button className="btn btn-primary">Resume Checkout</button></Link>
                      <Link href={cancelUrl}><button className="btn btn-outline">Cancel</button></Link>
                    </div>
                </div>
            </>
        );
    }

    return(
        <>
            <Head>
                <title>Booking</title>
                <meta name="description" content={`Booking for ${siteConfig.companyName}`}/>
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <div className="flex w-full flex-col border-b border-hairline pb-6">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-forest">Reservations</p>
                <h1 className="mt-1 font-serif text-4xl tracking-tight text-ink">Book a Room</h1>
                <p className="mt-1 text-sm text-muted">Select a room, pick a date, and choose an available time slot.</p>
            </div>
            <Booking />
        </>
    );
};

BookingPage.getLayout = function getLayout(page: ReactElement) {
    return (
        <RootLayout>
            <AccountLayout>
                {page}
            </AccountLayout>
        </RootLayout>
    );
};

export default BookingPage;
