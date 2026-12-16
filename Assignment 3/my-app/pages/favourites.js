import { useAtom } from "jotai";
import { favouritesAtom } from "@/store";

import BookCard from "@/components/BookCard";

import { Row, Col } from "react-bootstrap";

import PageHeader from "@/components/PageHeader";

export default function Favourites() {
  const [favourites] = useAtom(favouritesAtom);

  if (favourites.length === 0) {
    return (
      <>
        <PageHeader text="Favourites" />
        <p>Nothing Here</p>
        <p>Add a Book</p>
      </>
    );
  }

  return (
    <>
      <PageHeader text="Favourites" />

      <Row>
        {favourites.map((workId) => (
          <Col
            key={workId}
            lg={3}
            md={4}
            sm={6}
            className="mb-4"
          >
            <BookCard workId={workId} />
          </Col>
        ))}
      </Row>
    </>
  );
}