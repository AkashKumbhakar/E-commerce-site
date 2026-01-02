import Form from "react-bootstrap/Form";
import { Container, Row, Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { FaInstagram, FaFacebook} from "react-icons/fa";
const Footer = () => {
  return (
    <>
      <section style={{ backgroundColor: "rgba(0, 0, 0, 0.05)" }}>
        <h2 className="p-4 text-center">Get Exclusive Offers On Your Mail</h2>
        <Container>
          <Row>
            <Col className="col-5">
              <div className="p-5">
                <h2>Subscribe to our Newsletter</h2>
              </div>
            </Col>
            <Col className="col-7">
              <div className="ms-auto"></div>
              <Form>
                <Form.Group
                  className="mb-3"
                  controlId="exampleForm.ControlTextarea1"
                >
                  <Form.Label>Name</Form.Label>
                  <Form.Control type="text" />
                </Form.Group>
                <Form.Group
                  className="mb-3"
                  controlId="exampleForm.ControlInput1"
                >
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="name@example.com" />
                  <Button className="mt-3" type="submit" size="lg">
                    Subscribe
                  </Button>
                </Form.Group>
                <div className="p-2">
                  <FaFacebook size={30} className="m-4" /> 
                  <FaInstagram size={30} />
                </div>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>

      <div
        className="text-center text-white p-4"
        style={{ backgroundColor: "rgba(13, 10, 10, 0.97)" }}
      >
        © 2025 Copyright
      </div>
    </>
  );
};

export default Footer;
