import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { useState } from "react";
import NavDropdown from "react-bootstrap/NavDropdown";
import "../css/Header.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const Header = () => {
  const [searchText, setSearchText] = useState("");
  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
  };
  let token = sessionStorage.getItem('tokenValue')
  
  const navigate = useNavigate();
  const logOut = () => {
    sessionStorage.clear();
    //sessionStorage.removeItem("tokenValue");
    navigate('/')
  };
  
  return (
    <>
      <Navbar
        className=" justify-content-between"
        bg="primary "
        data-bs-theme="dark"
      >
        <Container>
          <Navbar.Brand as={Link} to ="/">E Comm</Navbar.Brand>
          <Form data-bs-theme="light" inline>
            <Row>
              <Col xs="auto">
                <Form.Control
                  type="text"
                  placeholder="Search"
                  className="nav-search mr-sm-2 "
                  id="search"
                  value={searchText}
                  onChange={handleSearchChange}
                />
              </Col>
              <Col xs="auto">
                <Button className="search-btn" type="submit">
                  Submit
                </Button>
              </Col>
            </Row>
          </Form>
          <Nav className="me-auto ">
            <NavDropdown
              title="User"
              data-bs-theme="light"
              id="basic-nav-dropdown"
            >
              {token?(<div><NavDropdown.Item as={Link} to ="/dashboard">Profile</NavDropdown.Item>
              <NavDropdown.Item onClick={logOut}>Log out</NavDropdown.Item></div>)
              :(<NavDropdown.Item as={Link} to ="/login">Log In</NavDropdown.Item>)}
              
            </NavDropdown>

            <Nav.Link as={Link} to ="/cart">Cart</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;

