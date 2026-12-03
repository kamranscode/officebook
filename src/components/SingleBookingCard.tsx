"use client"

import { type Booking } from "@prisma/client"
import { format } from "date-fns";
import { REFUND_TIME_LIMIT } from "~/constants/client/site";
import { checkWhatRoom } from "~/utils/utils";


type SingleBookingCardProps = {
    booking: Booking;
    handleDeleteBooking: (bookingId: string, bookingUserId: string) => void,
}

/**
 * Component that displays individual booking information and allows cancellation, controlled by UserBookings.
 * @params booking object
 */
export const SingleBookingCard: React.FC<SingleBookingCardProps> = ({booking, handleDeleteBooking}) => {
    const meetingDuration = (booking.endTime.getTime() - booking.startTime.getTime()) / 60_000; // Divide milliseconds by 60000 to get minutes.
    const roomName = checkWhatRoom(booking.roomId);

    const handleOpenModal = (id: string) => {
        const modalElement = document.getElementById(`modal_confirm_delete_${id}`) as HTMLDialogElement;
        
        const handleModalClick = (e: MouseEvent, modalElement: HTMLDialogElement) => {
            const dialogDimensions = modalElement.getBoundingClientRect();
            if (
                e.clientX < dialogDimensions.left ||
                e.clientX > dialogDimensions.right ||
                e.clientY < dialogDimensions.top ||
                e.clientY > dialogDimensions.bottom
            ) {
                modalElement.close();
                modalElement.removeEventListener("click", e => handleModalClick(e, modalElement));
            }
        };
        
        if (modalElement) {
            modalElement.showModal();
            modalElement.addEventListener("click", e => handleModalClick(e, modalElement));
        }
    };

    const handleCloseModal = (id: string) => {
        const modalElement = document.getElementById(`modal_confirm_delete_${id}`) as HTMLDialogElement;
        if (modalElement) {
            modalElement.close();
        }
    };

    return(
        <div>
            <div className="flex flex-col items-start justify-between gap-4 rounded-md border border-hairline bg-paper p-4 sm:flex-row sm:items-center">
                <p className="text-sm text-ink">You have a <span className="font-mono font-medium text-forest">{meetingDuration}-min</span> booking in <span className="font-medium">{roomName}</span> on {format(booking.startTime, `EEEE, MMMM do, yyyy, kk:mm`)}</p>
                <button 
                    type="button" 
                    onClick={() => handleOpenModal(booking.id)}
                    className="rounded-md border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-clay transition-colors hover:border-clay hover:bg-clay hover:text-white"
                >Cancel</button>
            </div>
            <dialog id={`modal_confirm_delete_${booking.id}`} className="rounded-lg border border-hairline bg-surface p-6 shadow-2xl backdrop:bg-ink/50">
                <form method="dialog">
                    <h3 className="font-bold text-lg text-center">Cancel booking?</h3>
                    <p className="py-4">
                        Confirm cancellation of
                        <span className="font-medium"> {roomName} </span> 
                        booking on 
                        <span className="font-medium"> {format(booking.startTime, `EEEE, MMMM do, yyyy, kk:mm`)}</span>
                        ?
                    </p>

                    {/* 
                        If booking contains a paymentIntentId, it means that it was individually purchased,
                        and that therefore it can be potentially refunded upon cancellation.
                    */}
                    {booking.paymentIntentId &&
                    <div className="flex justify-center">
                        {(
                            booking.paymentIntentId &&
                            (booking.startTime.getTime() - new Date().getTime()) > REFUND_TIME_LIMIT
                        ) ? (
                            <p className="bg-green-200 p-2 rounded-md mb-4">This cancellation will refund your purchase.</p>
                        ) : (
                            <p className="bg-red-200 p-2 rounded-md mb-4 max-w-md">This cancellation is within the {REFUND_TIME_LIMIT / 3_600_000}-hour window before the booking start time and can longer be refunded.</p>
                        )}
                    </div>}

                    <div className="flex justify-between">
                        <button
                            type="button"
                            className="btn btn-primary hover:bg-red-500"
                            onClick={() => handleDeleteBooking(booking.id, booking.userId)}
                        >
                            Confirm Cancellation
                        </button>
                        <button 
                            className="btn btn-secondary"
                            type="button" 
                            onClick={() => handleCloseModal(booking.id)}
                        >
                            Close
                        </button>
                    </div>
                </form>
            </dialog>
        </div>
    );
}
