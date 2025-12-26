import { NextResponse } from "next/server";
import dbConnect from "../../../lib/dbConnect";
import Booking from "../../../models/Booking";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/auth";

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        await dbConnect();

        // Create booking
        // Note: body.userId from client might be spoofed, better to use session.user.id if available in session object,
        // but authOptions callback puts it there.
        // We already ensured session exists.

        const newBooking = await Booking.create({
            ...body,
            userId: (session.user as any).id || body.userId
        });

        return NextResponse.json(newBooking, { status: 201 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: "Error creating booking", error: (error as Error).message }, { status: 500 });
    }
}

export async function GET(req: Request) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const bookings = await Booking.find({ userId: (session.user as any).id }).populate('serviceId');

    return NextResponse.json(bookings);
}
