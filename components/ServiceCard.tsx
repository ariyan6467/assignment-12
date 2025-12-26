import Link from "next/link";
import { IService } from "@/models/Service";
import Image from "next/image";
interface ServiceCardProps {
    service: IService;
}

const ServiceCard = ({ service }: ServiceCardProps) => {
    return (
        <div className="card w-full bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <figure className="h-48 overflow-hidden relative">
               <Image
                    src={service.image}
                    alt={service.title}
                   fill
                    className="object-cover transform hover:scale-105 transition-transform duration-500"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                />
                <div className="absolute top-0 right-0 bg-primary text-white px-3 py-1 m-2 rounded-lg font-bold">
                    ৳{service.price}/day
                </div>
            </figure>
            <div className="card-body">
                <h2 className="card-title text-2xl">{service.title}</h2>
                <p className="text-gray-600 line-clamp-3">{service.description}</p>
                <div className="card-actions justify-end mt-4">
                    <Link href={`/service/${service._id}`} className="btn btn-primary w-full">
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ServiceCard;
