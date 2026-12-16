/********************************************************************************
* WEB422 – Assignment 03
*
* I declare that this assignment is my own work in accordance with Seneca's
* Academic Integrity Policy:
*
* https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
*
* Name: Joao Gomes Carolino Oliveira Mello Student ID: 109307249 Date: 2026-12-15
*
********************************************************************************/

import PageHeader from "@/components/PageHeader";
import { Button, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useRouter } from "next/router";

export default function Search() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  function submitForm(data) {
    const queryParams = {};

    if (data.title) {
      queryParams.title = data.title;
    }

    if (data.author) {
      queryParams.author = data.author;
    }

    if (data.subject) {
      queryParams.subject = data.subject;
    }

    if (data.language) {
      queryParams.language = data.language;
    }

    if (data.first_publish_year) {
      queryParams.first_publish_year = data.first_publish_year;
    }

    router.push({
      pathname: "/books",
      query: queryParams
    });
  }

  return (
    <>
      <PageHeader
        text="Book Search"
        subtext="Search Open Library"
      />

      <Form onSubmit={handleSubmit(submitForm)}>
        <Form.Group className="mb-3">
          <Form.Label>Author</Form.Label>

          <Form.Control
            type="text"
            {...register("author", {
              required: true
            })}
          />

          {errors.author && (
            <div className="text-danger">
              Author is required
            </div>
          )}
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>

          <Form.Control
            type="text"
            {...register("title")}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Subject</Form.Label>

          <Form.Control
            type="text"
            {...register("subject")}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Language</Form.Label>

          <Form.Control
            type="text"
            {...register("language")}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>First Publish Year</Form.Label>

          <Form.Control
            type="number"
            {...register("first_publish_year")}
          />
        </Form.Group>

        <Button type="submit">
          Search
        </Button>
      </Form>
    </>
  );
}