"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { FaUserCircle } from "react-icons/fa";
import Image from "next/image";
const Navbar = () => {
    const { data: session } = useSession();

    const links = (
        <>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/services">Services</Link></li>
            {session && <li><Link href="/my-bookings">My Bookings</Link></li>}
        </>
    );

    return (
        <div className="navbar bg-base-100 shadow-sm px-4 md:px-8">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                        {links}
                    </ul>
                </div>
                <Link href="/" className="btn btn-ghost text-xl font-bold text-primary">Care.xyz</Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-2">
                    {links}
                </ul>
            </div>
            <div className="navbar-end">
                {session ? (
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                            <div className="w-10 rounded-full">
                                {session.user?.image ? (
                                    <Image
                                        alt="User Avatar"
                                        src={session.user.image}
                                        width={40}
                                        height={40}
                                        className="rounded-full object-cover"
                                    />
                                ) : (
                                    <FaUserCircle className="w-full h-full text-gray-500" />
                                )}
                            </div>
                        </div>
                        <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
                            <li className="menu-title">
                                <span>{session.user?.name}</span>
                            </li>
                            <li><button onClick={() => signOut()}>Logout</button></li>
                        </ul>
                    </div>
                ) : (
                    <Link href="/login" className="btn btn-primary btn-sm md:btn-md">Login</Link>
                )}
            </div>
        </div>
    );
};

export default Navbar;
