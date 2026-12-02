"use client";

import { signInWithCredentials } from "@/actions/sign-in";
import { Button } from "@heroui/button";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { useState } from "react";

interface IProps {
    onClose: () => void;
}

const LoginForm = ({ onClose }: IProps) => {
    const [formData, setFormData] = useState({ email: "", password: "" });

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault();
        console.log("Form submitted: ", formData);

        await signInWithCredentials(formData.email, formData.password);

        window.location.reload();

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
                    return null;
                }}
            />

            <div className="flex w-full gap-4 items-center pt-8 justify-end">
                <Button variant="light" onPress={onClose}>
                    Cancel
                </Button>
                <Button color="primary" type="submit">
                    Login
                </Button>
            </div>
        </Form>
    );
};

export default LoginForm;
