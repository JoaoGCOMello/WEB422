import { Container, Row, Col, Button } from "react-bootstrap";
import { useAtom } from "jotai";
import { favouritesAtom } from "@/store";

export default function BookDetails({
  book,
  workId,
  showFavouriteBtn = true
}) {
  const [favourites, setFavourites] = useAtom(favouritesAtom);

  function favouriteClicked() {
    if (favourites.includes(workId)) {
      setFavourites((current) =>
        current.filter((id) => id !== workId)
      );
    } else {
      setFavourites((current) => [...current, workId]);
    }
  }

  return (
    <>
      <Container>
        <Row>
          <Col lg="4">
            <img
              onError={(event) => {
                event.target.onerror = null;
                event.target.src =
                  "https://placehold.co/400x600?text=Cover+Not+Available";
              }}
              className="img-fluid w-100"
              src={`https://covers.openlibrary.org/b/id/${book?.covers?.[0]}-L.jpg`}
              alt="Listing Image"
            />
            <br />
            <br />

            {showFavouriteBtn && (
              <Button
                variant={
                  favourites.includes(workId)
                    ? "danger"
                    : "primary"
                }
                onClick={favouriteClicked}
              >
                {favourites.includes(workId)
                  ? "Remove from Favourites"
                  : "Add to Favourites"}
              </Button>
            )}
          </Col>

          <Col lg="8">
            <h3>{book.title}</h3>

            {book.description && (
              <p>
                {typeof book.description === "string"
                  ? book.description
                  : book.description.value}
              </p>
            )}

            {book.subject_people && (
              <>
                <br />
                <h5>Characters</h5>
                {book.subject_people.join(", ")}
              </>
            )}

            {book.subject_places && (
              <>
                <br />
                <br />
                <h5>Settings</h5>
                {book.subject_places.join(", ")}
              </>
            )}

            {book.links && (
              <>
                <br />
                <br />
                <h5>More Information</h5>

                {book.links.map((link, idx) => (
                  <span key={idx}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.title}
                    </a>
                    <br />
                  </span>
                ))}

                <br />
              </>
            )}
          </Col>
        </Row>
      </Container>
    </>
  );
}