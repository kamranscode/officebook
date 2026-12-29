import { type NextApiRequest, type NextApiResponse } from "next";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { bookingRouter } from "~/server/api/routers/booking";
import { prisma } from "~/server/db";
import { stripe } from "~/server/stripe/stripeClient";

const mocks = vi.hoisted(() => ({
  findFirst: vi.fn(),
  deleteBooking: vi.fn(),
  createStripeRefund: vi.fn(),
}));

vi.mock("~/server/auth", () => ({ getServerAuthSession: vi.fn() }));
vi.mock("~/server/db", () => ({
  prisma: {
    booking: { findFirst: mocks.findFirst, delete: mocks.deleteBooking },
  },
}));
vi.mock("~/server/stripe/stripeClient", () => ({ stripe: {} }));
vi.mock("~/server/stripe/stripeServerSideHandlers", () => ({
  createStripeRefund: mocks.createStripeRefund,
}));

const HOUR = 3_600_000;

const createCaller = (userId: string) =>
  bookingRouter.createCaller({
    session: {
      user: { id: userId },
      expires: new Date(Date.now() + 24 * HOUR).toISOString(),
    },
    prisma,
    stripe,
    req: {} as NextApiRequest,
    res: {} as NextApiResponse,
  });

describe("bookingRouter.deleteBooking", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("refunds and deletes a paid booking when its owner cancels it", async () => {
    // Well outside the 48-hour no-refund window.
    const startTime = new Date(Date.now() + 7 * 24 * HOUR);
    const booking = {
      id: "booking-1",
      userId: "owner-1",
      roomId: "room-1",
      startTime,
      endTime: new Date(startTime.getTime() + HOUR),
      createdAt: new Date(),
      updatedAt: new Date(),
      paymentIntentId: "pi_123",
    };
    mocks.findFirst.mockResolvedValue(booking);
    mocks.deleteBooking.mockResolvedValue(booking);
    mocks.createStripeRefund.mockResolvedValue({
      id: "re_123",
      status: "succeeded",
    });

    const result = await createCaller("owner-1").deleteBooking({
      bookingId: "booking-1",
      bookingUserId: "owner-1",
    });

    expect(result).toEqual(booking);
    expect(mocks.createStripeRefund).toHaveBeenCalledOnce();
    expect(mocks.createStripeRefund).toHaveBeenCalledWith({
      paymentIntentId: "pi_123",
      stripe,
    });
    expect(mocks.deleteBooking).toHaveBeenCalledOnce();
    expect(mocks.deleteBooking).toHaveBeenCalledWith({
      where: { id: "booking-1" },
    });
  });
});
