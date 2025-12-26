import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import dbConnect from "./dbConnect";
import User, { IUser } from "../models/User";
import bcrypt from "bcryptjs";

import { JWT } from "next-auth/jwt";

type AuthUser = {
    id: string;
    name: string;
    email: string;
    image?: string;
    role?: string;
};

type TokenWithMeta = JWT & {
    id?: string;
    role?: string;
};
export const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        }),
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Invalid credentials");
                }

                await dbConnect();
                 const user = await User.findOne({ email: credentials.email })
                    .select("+password")
                    .lean<IUser & { password?: string; _id: { toString(): string } }>();

                if (!user) {
                    throw new Error("Invalid credentials");
                }

               if (!user.password) {
                    throw new Error("Invalid credentials");
                }

                const isMatch = await bcrypt.compare(credentials.password, user.password);

                if (!isMatch) {
                    throw new Error("Invalid credentials");
                }

                // Return user object with id string
                return {
                     id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                    image: user.image,
                    role: user.role
                } satisfies AuthUser;
            },
        }),
    ],
    session: {
        strategy: "jwt",
    },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                const authUser = user as Partial<AuthUser>;
                token.id = authUser.id;
                token.role = authUser.role;
            }
             return token as TokenWithMeta;
        },
        async session({ session, token }) {
            if (session.user) {
                const tokenWithMeta = token as TokenWithMeta;
                const userWithMeta = session.user as typeof session.user & { id?: string; role?: string };
                userWithMeta.id = typeof tokenWithMeta.id === "string" ? tokenWithMeta.id : undefined;
                userWithMeta.role = typeof tokenWithMeta.role === "string" ? tokenWithMeta.role : undefined;
            }
            return session;
        },
    },
    pages: {
        signIn: "/login",
    },
};
