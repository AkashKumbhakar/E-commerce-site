import React from "react";
import { Container, Row, Col, Carousel } from "react-bootstrap";
import Catagory from "./Products/Catagory";
import AllProd from "./Products/AllProd";


const Homepage = () => {
  
  
  const carouselItemStyle = {
    height: "400px",
  };

  const details = [
    {
      id: 1,
      img_url: "../../public/assets/banner1.jpg",
      label: "First Slide",
      text: "Example of slide 1",
    },
    {
      id: 2,
      img_url: "../../public/assets/banner2.jpg",
      label: "Second Slide",
      text: "Example of slide 2",
    },
  ];
  return (
    <>
      <Carousel data-bs-theme="dark">
        {details.map((info) => (
          <Carousel.Item style={carouselItemStyle} key={info.id}>
            <img
              className="d-block w-100 img-fluid object-fit-cover"
              src={info.img_url}
            />
          </Carousel.Item>
        ))}
      </Carousel>
      <Container>
        <Row>
          <Col sm={2}>
            <Catagory></Catagory>
          </Col>

          <Col sm={10}>
            <AllProd></AllProd>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Homepage;
