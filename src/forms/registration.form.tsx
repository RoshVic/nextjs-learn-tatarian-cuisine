"use client";

import { registerUser } from "@/actions/register";
import { Button } from "@heroui/button";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { useState } from "react";

interface IProps {
    onClose: () => void;
}

const RegistrationForm = ({ onClose }: IProps) => {
    const [formData, setFormData] = useState({ email: "", password: "", confirmPassword: "" });

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault();
        console.log("Form submitted: ", formData);

        const result = await registerUser(formData);

        console.log("resUlt: ", result);

        onClose();
    };
    0;
    return (
        <Form className="w-full" onSubmit={handleSubmit}>
            <Input
                aria-label="Email"
                isRequired
                name="email"
                placeholder="Enter email"
                type="email"
                value={formData.email}
                classNames={{ inputWrapper: "bg-default-100", input: "text-sm focus:outline-none" }}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                validate={(value) => {
                    if (!value) return "Email is mandatory";
                    if (!validateEmail(value)) return "Incorrect email";
                    return null;
                }}
            />

            <Input
                aria-label="Password"
                isRequired
                name="password"
                placeholder="Enter password"
                type="password"
                value={formData.password}
                classNames={{ inputWrapper: "bg-default-100", input: "text-sm focus:outline-none" }}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                validate={(value) => {
                    if (!value) return "Password is mandatory";
                    if (value.length < 6) return "Password must be at least 6 characters long";
                    return null;
                }}
            />

            <Input
                aria-label="Confirm password"
                isRequired
                name="confirmPassword"
                placeholder="Confirm password"
                type="password"
                value={formData.confirmPassword}
                classNames={{ inputWrapper: "bg-default-100", input: "text-sm focus:outline-none" }}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                validate={(value) => {
                    if (!value) return "Confirm password is mandatory";
                    if (value !== formData.password) return "Passwords are not matching up";
                    return null;
                }}
            />

            <div className="flex w-full gap-4 items-center pt-8 justify-end">
                <Button variant="light" onPress={onClose}>
                    Cancel
                </Button>
                <Button color="primary" type="submit">
                    Sign Up
                </Button>
            </div>
        </Form>
    );
};

export default RegistrationForm;
