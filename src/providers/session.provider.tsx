"use server";

import { auth } from "@/auth/auth";
import { SessionProvider } from "next-auth/react";
import { connection } from "next/server";

interface IProps {
    children: React.ReactNode;
}

export async function SessionProviderWrapper({ children }: IProps) {
    await connection();
    const sessionAuth = await auth();

    return <SessionProvider session={sessionAuth}>{children}</SessionProvider>;
}
