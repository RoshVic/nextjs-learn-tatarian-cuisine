"use server";

import { signIn } from "@/auth/auth";
import { AuthError } from "next-auth";

export async function signInWithCredentials(email: string, password: string) {
    try {
        await signIn("credentials", {
            email,
            password,
            redirect: false,
        });

        return;
    } catch (error) {
        console.log(error);
        if (error instanceof AuthError) {
            return {
                ok: false as const,
                error: error.type === "CredentialsSignin" ? "Invalid email or password" : "Something went wrong",
            };
        }
        throw error;
    }
}
