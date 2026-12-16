import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import { useAtom } from "jotai";

import { favouritesAtom } from "@/store";
import { readToken, isAuthenticated, removeToken } from "@/lib/authenticate";

export default function MainNav() {
  const router = useRouter();

  const [, setFavourites] = useAtom(favouritesAtom);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(isAuthenticated() ? readToken() : null);
  }, [router.asPath]);

  function logout() {
    removeToken();
    setFavourites(null);
    setUser(null);
    router.push("/login");
  }

  return (
    <>
      <Navbar expand="lg" className="navbar-dark bg-dark fixed-top">
        <Container>
          <Navbar.Brand as={Link} href="/">
            Joao Gomes Carolino Oliveira Mello
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} href="/about">
                About
              </Nav.Link>

              {user && (
                <Nav.Link as={Link} href="/favourites">
                  Favourites
                </Nav.Link>
              )}
            </Nav>

            <Nav>
              {user ? (
                <NavDropdown
                  title={user.userName}
                  id="user-dropdown"
                  align="end"
                >
                  <NavDropdown.Item onClick={logout}>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <>
                  <Nav.Link as={Link} href="/login">
                    Login
                  </Nav.Link>

                  <Nav.Link as={Link} href="/register">
                    Register
                  </Nav.Link>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <br />
      <br />
    </>
  );
}