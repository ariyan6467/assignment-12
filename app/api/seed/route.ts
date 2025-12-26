import { NextResponse } from "next/server";
import dbConnect from "../../../lib/dbConnect";
import Service from "../../../models/Service";

export async function GET() {
    await dbConnect();

    const seedServices = [
        {
            title: "Baby Care",
            slug: "baby-care",
            description: "Professional and loving care for your little ones. We provide experienced babysitters who ensure your child's safety and happiness.",
            image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
            price: 1500, // Daily rate in BDT (assumed)
        },
        {
            title: "Elderly Care",
            slug: "elderly-care",
            description: "Compassionate support for the elderly. Our caregivers help with daily activities, medication reminders, and companionship.",
            image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
            price: 2000,
        },
        {
            title: "Sick People Service", // As per requirements
            slug: "sick-care",
            description: "Specialized care for sick or recovering individuals. We provide assistance during recovery and monitor health vitals.",
            image: "https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
            price: 2500,
        },
    ];

    try {
        // Upsert services
        for (const service of seedServices) {
            await Service.findOneAndUpdate(
                { slug: service.slug },
                service,
                { upsert: true, new: true }
            );
        }
        return NextResponse.json({ message: "Seeding successful" });
    } catch (error) {
        return NextResponse.json({ message: "Error seeding data", error: (error as Error).message }, { status: 500 });
    }
}
