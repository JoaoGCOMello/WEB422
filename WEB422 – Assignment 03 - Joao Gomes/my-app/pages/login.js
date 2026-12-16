import { useState } from "react";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { useAtom } from "jotai";
import { Alert, Button, Form } from "react-bootstrap";

import PageHeader from "@/components/PageHeader";
import { favouritesAtom } from "@/store";
import { authenticateUser } from "@/lib/authenticate";
import { getFavourites } from "@/lib/userData";

export default function Login() {
    const router = useRouter();

    const [warning, setWarning] = useState("");
    const [, setFavouritesList] = useAtom(favouritesAtom);

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();

    async function updateAtom() {
        setFavouritesList(await getFavourites());
    }

    async function submitForm(data) {
        try {
            await authenticateUser(data.userName, data.password);
            await updateAtom();
            router.push("/");
        } catch (err) {
            setWarning(err.message);
        }
    }

    return (
        <>
            <PageHeader
                text="Login"
                subtext="Please log in to access your account."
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

                <Button type="submit">
                    Login
                </Button>
            </Form>
        </>
    );
}