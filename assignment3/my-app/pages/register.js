import { useState } from "react";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { Alert, Button, Form } from "react-bootstrap";

import PageHeader from "@/components/PageHeader";
import { registerUser } from "@/lib/authenticate";

export default function Register() {
    const router = useRouter();

    const [warning, setWarning] = useState("");

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm();

    async function submitForm(data) {
        try {
            await registerUser(data.userName, data.password, data.password2);
            router.push("/login");
        } catch (err) {
            setWarning(err.message);
        }
    }

    return (
        <>
            <PageHeader
                text="Register"
                subtext="Create a new account."
            />

            {warning && (
                <Alert variant="danger">
                    {warning}
                </Alert>
            )}

            <Form onSubmit={handleSubmit(submitForm)}>
                <Form.Group className="mb-3">
                    <Form.Label>Username</Form.Label>

                    <Form.Control
                        type="text"
                        {...register("userName", {
                            required: true
                        })}
                    />

                    {errors.userName && (
                        <div className="text-danger">
                            Username is required
                        </div>
                    )}
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>

                    <Form.Control
                        type="password"
                        {...register("password", {
                            required: true
                        })}
                    />

                    {errors.password && (
                        <div className="text-danger">
                            Password is required
                        </div>
                    )}
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Confirm Password</Form.Label>

                    <Form.Control
                        type="password"
                        {...register("password2", {
                            required: true,
                            validate: (value) =>
                                value === watch("password")
                        })}
                    />

                    {errors.password2 && (
                        <div className="text-danger">
                            Passwords must match
                        </div>
                    )}
                </Form.Group>

                <Button type="submit">
                    Register
                </Button>
            </Form>
        </>
    );
}