import dbConnect from "@/lib/dbConnect";
import Service from "@/models/Service";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
interface PageProps {
    params: {
        id: string;
    };
}

async function getService(id: string) {
    await dbConnect();
    try {
        const service = await Service.findById(id).lean();
        if (!service) return null;
        return JSON.parse(JSON.stringify(service));
   } catch (error) {
        console.error(error);
        return null;
    }
}

export async function generateMetadata({ params }: PageProps) {
    const service = await getService(params.id);
    if (!service) return { title: "Service Not Found" };
    return {
        title: `${service.title} - Care.xyz`,
        description: service.description,
    };
}

export default async function ServiceDetailPage({ params }: PageProps) {
    const service = await getService(params.id);

    if (!service) {
        notFound();
    }

    return (
        <div className="container mx-auto py-16 px-4">
            <div className="flex flex-col lg:flex-row gap-12 bg-base-100 shadow-xl rounded-2xl overflow-hidden">
                <div className="lg:w-1/2">
                   <Image
                        src={service.image}
                        alt={service.title}
                        width={800}
                        height={600}
                        className="w-full h-full object-cover min-h-[400px]"
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        priority
                    />
                </div>
                <div className="lg:w-1/2 p-8 flex flex-col justify-center">
                    <h1 className="text-4xl font-bold mb-4">{service.title}</h1>
                    <div className="badge badge-primary badge-lg mb-6 text-lg p-4">৳{service.price} / day</div>
                    <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                        {service.description}
                    </p>

                    <div className="card-actions">
                        <Link href={`/booking/${service._id}`} className="btn btn-primary btn-wide text-lg">
                            Book This Service
                        </Link>
                    </div>

                    <div className="mt-8 divider"></div>
                    <div className="text-sm text-gray-500">
                        <p>Includes vetted professionals, insurance coverage, and 24/7 support.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
