import { object, email, string, number } from "zod";
import { z } from "zod";

export const signInSchema = object({
    email: email({ error: "Invalid email" }).min(1, "Email is required"),
    password: string({ error: "Password is required" })
        .min(1, "Password is required")
        .min(6, "Password must be more than 8 characters")
        .max(32, "Password must be less than 32 characters"),
});

export const ingredientSchema = object({
    name: string({ error: "Invalid name" }).min(1, "Name is required"),
    category: z.enum(["VEGETABLES", "FRUITS", "MEAT", "DAIRY", "SPICES", "OTHER"]),
    unit: z.enum(["GRAMS", "KILOGRAMS", "LITERS", "MILLILITERS", "PIECES"]),
    pricePerUnit: number({ error: "Price must be a number" }).min(0, "Price must not be negative").nullable(),
    description: string().optional(),
});
