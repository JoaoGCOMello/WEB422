import { Card } from "react-bootstrap";
import Link from "next/link";
import useSWR from "swr";

export default function BookCard({ workId }) {
  const { data, error } = useSWR(`https://openlibrary.org/works/${workId}.json`);

  if (!data) { return null; }

  return (
    <Card>
      <Card.Img
        variant="top"
        src={`https://covers.openlibrary.org/b/id/${data?.covers?.[0]}-M.jpg`}
      />

      <Card.Body>
        <Card.Title>{data.title}</Card.Title>

        <Card.Text>{data.first_publish_date || "Unknown"}</Card.Text>

        <Link href={`/works/${workId}`}>Details</Link>
      </Card.Body>
    </Card>
  );
}