import { NextResponse } from "next/server";
import dbConnect from "../../../lib/dbConnect";
import Booking from "../../../models/Booking";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/auth";

type BookingPayload = {
    serviceId: string;
    userId?: string;
    duration: number;
    startDate?: string;
    address: {
        division: string;
        district: string;
        city: string;
        area: string;
        details: string;
    };
    totalCost: number;
    status?: string;
};


export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json() as BookingPayload;
        await dbConnect();

        // Create booking
        // Note: body.userId from client might be spoofed, better to use session.user.id if available in session object,
        // but authOptions callback puts it there.
        // We already ensured session exists.

    const sessionUser = session.user as { id?: string } | undefined;
        const userId = sessionUser?.id ?? body.userId;

        if (!userId) {
            return NextResponse.json({ message: "Unable to determine user for booking" }, { status: 400 });
        }



        const newBooking = await Booking.create({
            ...body,
            userId
        });

        return NextResponse.json(newBooking, { status: 201 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: "Error creating booking", error: (error as Error).message }, { status: 500 });
    }
}

export async function GET() {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const sessionUser = session.user as { id?: string } | undefined;
    if (!sessionUser?.id) {
        return NextResponse.json({ message: "Unable to determine user for booking lookup" }, { status: 400 });
    }

    const bookings = await Booking.find({ userId: sessionUser.id }).populate('serviceId');

    return NextResponse.json(bookings);
}
