import { z } from "zod";
import {
    createTRPCRouter,
    protectedProcedure
} from "~/server/api/trpc";
import { TRPCError } from '@trpc/server';
import { REFUND_TIME_LIMIT_SHORTER } from "~/constants/client/site";
import { createStripeRefund } from "~/server/stripe/stripeServerSideHandlers";

export const bookingRouter = createTRPCRouter({
    getRooms: protectedProcedure.query(({ ctx }) => {
        return ctx.prisma.room.findMany();
    }),
    getRoomBookings: protectedProcedure
        .input(z.object({ roomId: z.string().nullish() }).nullish())
        .query(({ ctx, input }) => {
            return input?.roomId ? (ctx.prisma.booking.findMany({
                where: {
                    roomId: input?.roomId,
                    startTime: {gte: new Date()},
                }
            })) : (null);
        }),
    getUserBookings: protectedProcedure
        .query(({ ctx }) => {
            return ctx.prisma.booking.findMany({
                where: {
                    userId: ctx.session.user.id,
                    startTime: {gte: new Date()},
                }
            });
        }),
    createBooking: protectedProcedure
        .input(z.object({ roomId: z.string(), startTime: z.date(), endTime: z.date(), userId: z.string() }))
        .mutation(({ ctx, input }) => {
            return ctx.prisma.booking.create({
                data: {
                    roomId: input.roomId,
                    startTime: input.startTime,
                    endTime: input.endTime, 
                    userId: input.userId
                }
            });
        }),
    deleteBooking: protectedProcedure
        .input(z.object({ bookingId: z.string() }))
        .mutation(async ({ ctx, input }) => {
            // Ownership comes from the session, never from client input. Someone else's
            // booking looks the same as a missing one, so its existence isn't revealed.
            const booking = await ctx.prisma.booking.findFirst({
                where: {
                    id: input.bookingId,
                    userId: ctx.session.user.id,
                }
            });

            if (!booking) {
                throw new TRPCError({
                    code: 'NOT_FOUND',
                    message: 'Booking not found',
                });
            }

            if (
                booking.paymentIntentId &&
                (booking.startTime.getTime() - new Date().getTime()) > REFUND_TIME_LIMIT_SHORTER
            ) {
                const refund = await createStripeRefund({paymentIntentId: booking.paymentIntentId, stripe: ctx.stripe});
                console.log("==> REFUND OBJECT\n", refund);
            }

            return await ctx.prisma.booking.delete({
                where: {
                    id: booking.id,
                }
            });
        }),
})