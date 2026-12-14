import { Card } from "react-bootstrap";

export default function PageHeader({ text, subtext }) {
  return (
    <>
      <Card bg="light">
        <Card.Body>
          <strong>{text}</strong>
          <br />
          {subtext && subtext}
        </Card.Body>
      </Card>
      <br />
    </>
  );
}