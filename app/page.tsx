import dbConnect from "../lib/dbConnect";
import Service, { IService } from "../models/Service";
import ServiceCard from "../components/ServiceCard";
import Link from "next/link";
import { FaUserMd, FaChild, FaBlind } from "react-icons/fa";

async function getServices(): Promise<IService[]> {
    await dbConnect();
    const services = await Service.find({}).lean();
      return JSON.parse(JSON.stringify(services)) as IService[];
}

export default async function Home() {
    const services = await getServices();

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <div
                className="hero min-h-[70vh]"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80)' }}
            >
                <div className="hero-overlay bg-opacity-60 bg-blue-900/40"></div>
                <div className="hero-content text-center text-neutral-content">
                    <div className="max-w-md">
                        <h1 className="mb-5 text-5xl font-bold">Care.xyz</h1>
                        <p className="mb-5 text-lg">
                            Reliable and trusted care services for your loved ones.
                            We make caregiving easy, secure, and accessible for everyone.
                        </p>
                        <Link href="/services" className="btn btn-primary btn-lg">Find a Caregiver</Link>
                    </div>
                </div>
            </div>

            {/* About Section */}
            <section className="py-16 px-4 bg-base-200">
                <div className="container mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-10 text-primary">Why Choose Us?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="card bg-base-100 shadow-xl p-6 text-center">
                            <div className="text-5xl text-primary mx-auto mb-4"><FaChild /></div>
                            <h3 className="text-xl font-bold mb-2">Expert Baby Care</h3>
                            <p>Trusted babysitters vetted for safety and experience.</p>
                        </div>
                        <div className="card bg-base-100 shadow-xl p-6 text-center">
                            <div className="text-5xl text-primary mx-auto mb-4"><FaBlind /></div>
                            <h3 className="text-xl font-bold mb-2">Elderly Compassion</h3>
                            <p>Dignified care for your elders with attention to detail.</p>
                        </div>
                        <div className="card bg-base-100 shadow-xl p-6 text-center">
                            <div className="text-5xl text-primary mx-auto mb-4"><FaUserMd /></div>
                            <h3 className="text-xl font-bold mb-2">Specialized Care</h3>
                            <p>Professional assistance for sick or recovering family members.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Overview */}
            <section className="py-16 px-4">
                <div className="container mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-10">Our Services</h2>
                    {services.length === 0 ? (
                        <div className="text-center">
                            <p className="text-xl text-gray-500 mb-4">No services available at the moment.</p>
                            <p className="text-sm">Please run the seed script or add services.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                          {services.slice(0, 3).map((service) => (
                                <ServiceCard key={service._id.toString()} service={service} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-16 px-4 bg-primary text-white">
                <div className="container mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-10">What Families Say</h2>
                    <div className="carousel w-full max-w-4xl mx-auto space-x-4 bg-transparent p-4">
                        <div id="item1" className="carousel-item w-full flex flex-col items-center">
                            <p className="italic text-xl mb-4">&ldquo;Care.xyz was a lifesaver when I needed a sitter last minute!&rdquo;</p>
                            <span className="font-bold">- Sarah J.</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
