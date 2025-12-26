"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type ServiceResponse = {
    _id: string;
    price: number;
};

type SessionUser = {
    id?: string;
    name?: string | null;
    email?: string | null;
};


export default function BookingPage({ params }: { params: { id: string } }) {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    // Form State
    const [duration, setDuration] = useState(1);
    const [address, setAddress] = useState({
        division: "",
        district: "",
        city: "",
        area: "",
        details: ""
    });

    // This would ideally come from the Service fetch, but we can pass it or fetch it again.
    // For simplicity, we just use the ID and fetching isn't shown here but we assume we know the price or fetch it.
    // I'll fetch service details client side or assume a daily rate for demo if acceptable, 
    // BUT to do "Total Cost Calculation" we need the price.
    // Let's fetch the service price.
    const [servicePrice, setServicePrice] = useState(0);

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push(`/login?callbackUrl=/booking/${params.id}`);
        }

        // Fetch service price
        const fetchService = async () => {
            try {
                // We can reuse the API route GET all and find one, or update API to get one. 
                // Or just fetch all and filter since we don't have single GET API yet.
                const res = await fetch("/api/services");
                  const data: ServiceResponse[] = await res.json();
                const service = data.find((item) => item._id === params.id);
                if (service) setServicePrice(service.price);
            } catch (error) {
                console.error(error);
            }
        };

        if (params.id) fetchService();

    }, [status, router, params.id]);

    if (status === "loading") return <div className="text-center py-20">Loading...</div>;

    const totalCost = duration * servicePrice;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

         const sessionUser = session?.user as SessionUser | undefined;

        if (!sessionUser?.id) {
            setLoading(false);
            alert("Unable to determine the current user. Please sign in again.");
            return;
        }

        const bookingData = {
            serviceId: params.id,
         userId: sessionUser.id, // Need to ensure session has ID
            userName: sessionUser.name ?? undefined,
            userEmail: sessionUser.email ?? undefined,
            duration,
            address,
            totalCost,
            status: "Pending" // Explicitly pending
        };

        try {
            const res = await fetch("/api/bookings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(bookingData)
            });

            if (res.ok) {
                router.push("/my-bookings");
            } else {
                alert("Booking failed");
            }
      } catch (error) {
            console.error(error);
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold text-center mb-10">Book Service</h1>

            <div className="max-w-2xl mx-auto bg-base-100 shadow-xl rounded-xl p-8">
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Duration */}
                    <div className="form-control">
                        <label className="label font-bold">Duration (Days)</label>
                        <input
                            type="number"
                            min="1"
                            value={duration}
                            onChange={(e) => setDuration(parseInt(e.target.value))}
                            className="input input-bordered"
                        />
                    </div>

                    {/* Address Group */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-control">
                            <label className="label">Division</label>
                            <input type="text" className="input input-bordered" required
                                onChange={(e) => setAddress({ ...address, division: e.target.value })} />
                        </div>
                        <div className="form-control">
                            <label className="label">District</label>
                            <input type="text" className="input input-bordered" required
                                onChange={(e) => setAddress({ ...address, district: e.target.value })} />
                        </div>
                        <div className="form-control">
                            <label className="label">City</label>
                            <input type="text" className="input input-bordered" required
                                onChange={(e) => setAddress({ ...address, city: e.target.value })} />
                        </div>
                        <div className="form-control">
                            <label className="label">Area</label>
                            <input type="text" className="input input-bordered" required
                                onChange={(e) => setAddress({ ...address, area: e.target.value })} />
                        </div>
                    </div>
                    <div className="form-control">
                        <label className="label">Full Address / Street</label>
                        <textarea className="textarea textarea-bordered h-24" required
                            onChange={(e) => setAddress({ ...address, details: e.target.value })}></textarea>
                    </div>

                    {/* Cost Summary */}
                    <div className="alert alert-info mt-6">
                        <div>
                            <h3 className="font-bold">Total Estimated Cost</h3>
                            <div className="text-sm">Rate: ৳{servicePrice}/day x {duration} days</div>
                        </div>
                        <div className="text-2xl font-bold">
                            ৳{totalCost}
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary w-full mt-6" disabled={loading || servicePrice === 0}>
                        {loading ? "Confirming..." : "Confirm Booking"}
                    </button>
                </form>
            </div>
        </div>
    );
}
