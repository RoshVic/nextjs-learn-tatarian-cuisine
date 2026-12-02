"use server";

import { signOut } from "@/auth/auth";

export async function signOutFunc() {
    try {
        const result = await signOut({
            redirect: false,
        });
        console.log("rEsult: ", result);

        return result;
    } catch (error) {
        console.error("Authorization error: ", error);
        throw error;
    }
}
