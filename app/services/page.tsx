import ServiceCard from "@/components/ServiceCard";
import dbConnect from "@/lib/dbConnect";
import Service, { IService } from "@/models/Service";

async function getServices() {
    await dbConnect();
    const services = await Service.find({}).lean();
    return JSON.parse(JSON.stringify(services)) as IService[];
}

export const metadata = {
    title: "Services - Care.xyz",
    description: "Browse all available care services from Care.xyz.",
};

export default async function ServicesPage() {
    const services = await getServices();

    return (
        <div className="container mx-auto py-12 px-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">Our Care Services</h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Explore our full list of trusted care services tailored for your family&apos;s needs.
                </p>
            </div>

            {services.length === 0 ? (
                <div className="text-center">
                    <p className="text-xl text-gray-500 mb-4">No services available right now.</p>
                    <p className="text-sm">Run the seed script or add services via the admin panel.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <ServiceCard key={service._id.toString()} service={service} />
                    ))}
                </div>
            )}
        </div>
    );
}