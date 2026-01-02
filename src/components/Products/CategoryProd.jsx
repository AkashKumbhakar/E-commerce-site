import React from "react";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { Container, Row, Col, Card, Breadcrumb } from "react-bootstrap";
import { catewiseProdApi } from "../../api/api";
import Category from "./Catagory";

const CategoryProd = () => {
  let { item } = useParams();
  let api = catewiseProdApi + "/" + item;

  let [cateProduct, setCateProduct] = useState([]);
  let getCateProd = () => {
    axios
      .get(api)
      .then((res) => {
        //alert("Product fetched");
        //console.log(res,"Products");
        //console.log(res.data.products);
        setCateProduct(res.data.products);
      })
      .catch((err) => {
        alert("Error to fetch");
        console.log("Fetching err", err);
      });
  };

  useEffect(() => {
    getCateProd();
  }, [setCateProduct]);

  if (cateProduct.length < 1) {
    return <h2>Products Loading....</h2>;
  }
  return (
    <Container>
      <Row>
        <Col sm={2}>
          <Category></Category>
        </Col>
        <Col sm={10}>
          <Row className="m-3">
            <Breadcrumb>
              <Breadcrumb.Item href="/">Home</Breadcrumb.Item>

              <Breadcrumb.Item active>
                {item.charAt(0).toUpperCase() + item.slice(1)} Products
              </Breadcrumb.Item>
            </Breadcrumb>
          </Row>
          <Row>
            <h2 className="m-2">
              {item.charAt(0).toUpperCase() + item.slice(1)} Products
            </h2>
          </Row>
          <Row>
            {cateProduct.map((prod) => (
              <Col sm={3} className=" m-3">
                <Card style={{ width: "18rem" }} className="m-3">
                  <Card.Img variant="top" src={prod.thumbnail} />
                  <Card.Body>
                    <Card.Title>{prod.title} </Card.Title>
                    <Card.Text>
                      {" "}
                      <b> Price : </b> $
                      {(
                        prod.price -
                        (prod.price * prod.discountPercentage) / 100
                      ).toFixed(2)}{" "}
                      <br /> <s> ${prod.price} </s> &nbsp;{" "}
                      {prod.discountPercentage.toFixed()}% off
                    </Card.Text>
                    <Link
                      to={`/products/${prod.category}/${prod.id}`}
                      className="btn btn-primary"
                    >
                      Details
                    </Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default CategoryProd;
