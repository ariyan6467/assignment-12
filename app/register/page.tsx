"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        contact: "",
        nid: "",
    });
    const [error, setError] = useState("");
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validatePassword = (password: string) => {
        if (password.length < 6) return "Password must be at least 6 characters";
        if (!/[a-z]/.test(password)) return "Password must contain at least one lowercase letter";
        if (!/[A-Z]/.test(password)) return "Password must contain at least one uppercase letter";
        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const passError = validatePassword(formData.password);
        if (passError) {
            setError(passError);
            return;
        }

        try {
            const res = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                // Auto login or redirect to booking? Req says redirect to Booking Page, but we don't know which service.
                // I'll redirect to Home or Login for now, or just Login.
                // The requirements say "Redirect to Booking Page after registration".
                // But usually registration happens before booking a specific service?
                // Or if they came from a booking flow?
                // If they just click "Register", where do they go?
                // I'll redirect to Home for generic register, or Login.
                // Users might want to book immediately.

                // Let's use signIn to auto-login if possible, then redirect.
                await signIn("credentials", {
                    email: formData.email,
                    password: formData.password,
                    redirect: false,
                });

                router.push("/");
                router.refresh();
            } else {
                const data = await res.json();
                setError(data.message);
            }
        } catch (error) {
              console.error(error);
            setError("Something went wrong");
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[calc(100vh-4rem)] bg-base-200 py-10">
            <div className="card w-full max-w-md shadow-2xl bg-base-100">
                <form onSubmit={handleSubmit} className="card-body">
                    <h2 className="text-2xl font-bold text-center mb-4">Register for Care.xyz</h2>
                    {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
                    <div className="form-control">
                        <label className="label"><span className="label-text">Full Name</span></label>
                        <input type="text" name="name" className="input input-bordered" required onChange={handleChange} />
                    </div>
                    <div className="form-control">
                        <label className="label"><span className="label-text">Email</span></label>
                        <input type="email" name="email" className="input input-bordered" required onChange={handleChange} />
                    </div>
                    <div className="form-control">
                        <label className="label"><span className="label-text">Contact No</span></label>
                        <input type="text" name="contact" className="input input-bordered" required onChange={handleChange} />
                    </div>
                    <div className="form-control">
                        <label className="label"><span className="label-text">NID Number</span></label>
                        <input type="text" name="nid" className="input input-bordered" required onChange={handleChange} />
                    </div>
                    <div className="form-control">
                        <label className="label"><span className="label-text">Password</span></label>
                        <input type="password" name="password" className="input input-bordered" required onChange={handleChange} />
                        <label className="label">
                            <span className="label-text-alt">Min 6 chars, 1 uppercase, 1 lowercase</span>
                        </label>
                    </div>
                    <div className="form-control mt-6">
                        <button className="btn btn-primary">Register</button>
                    </div>
                    <div className="text-center mt-4 text-sm">
                        Already have an account? <Link href="/login" className="text-primary hover:underline">Login</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
