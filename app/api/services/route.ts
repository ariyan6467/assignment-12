import { NextResponse } from "next/server";
import dbConnect from "../../../lib/dbConnect";
import Service from "../../../models/Service";

export async function GET() {
    await dbConnect();
    try {
        const services = await Service.find({});
        return NextResponse.json(services);
    } catch (error) {
          console.error("Error fetching services", error);
        return NextResponse.json({ message: "Error fetching services" }, { status: 500 });
    }
}
