import { useState } from "react";
import HotelNav1 from "../assets/HotelNav1.png";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { IoMdContact } from "react-icons/io";
import user from "../assets/user.png";

import { Link, useNavigate } from "react-router-dom";

function Navbars() {
  const [menu, setMenu] = useState("HOME");
  const navigate = useNavigate();
  return (
    <>
      <div>
        {/* ---------------- Navbar ---------------- */}
        {/* <div style={{padding:"5px 70px"}}><img src={HotelNav1} alt="" width={50} /></div> */}

        <Navbar expand="lg" className="bg-body-tertiary">
          <Container className="Nav-container">
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <div className="nav-img">
                <img src={HotelNav1} alt="" width={50} />
              </div>
              <Nav className="me-auto">
                <Nav.Link
                  as={Link}
                  to={"/"}
                  className={menu === "HOME" ? "active" : ""}
                  onClick={() => setMenu("HOME")}
                >
                  HOME
                </Nav.Link>
                <NavDropdown
                  title="ROOMS"
                  className={menu === "ROOMS" ? "active" : ""}
                  onClick={() => setMenu("ROOMS")}
                  id="basic-nav-dropdown"
                >
                  <NavDropdown.Item
                    as={Link}
                    to={"/room"}
                    style={{ backgroundColor: "black", color: "white" }}
                  >
                    Standard Room
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    as={Link}
                    to={"/room"}
                    style={{ backgroundColor: "black", color: "white" }}
                  >
                    Family Room
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    as={Link}
                    to={"/room"}
                    style={{ backgroundColor: "black", color: "white" }}
                  >
                    Single Room
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    as={Link}
                    to={"/room"}
                    style={{ backgroundColor: "black", color: "white" }}
                  >
                    Deluxe Room
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    as={Link}
                    to={"/room"}
                    style={{ backgroundColor: "black", color: "white" }}
                  >
                    Luxury Room
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    as={Link}
                    to={"/room"}
                    style={{ backgroundColor: "black", color: "white" }}
                  >
                    Single Room
                  </NavDropdown.Item>
                </NavDropdown>
                <Nav.Link
                  as={Link}
                  to={"/event"}
                  className={menu === "EVENTS" ? "active" : ""}
                  onClick={() => setMenu("EVENTS")}
                >
                  EVENTS
                </Nav.Link>
                <Nav.Link
                  as={Link}
                  to={"/about"}
                  className={menu === "ABOUT" ? "active" : ""}
                  onClick={() => setMenu("ABOUT")}
                >
                  ABOUT
                </Nav.Link>
                <Nav.Link
                  as={Link}
                  to={"/contact"}
                  className={menu === "CONTACT" ? "active" : ""}
                  onClick={() => setMenu("CONTACT")}
                >
                  CONTACT
                </Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </div>
    </>
  );
}
export default Navbars;
