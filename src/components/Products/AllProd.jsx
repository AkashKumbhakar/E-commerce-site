import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { allProd } from "../../api/api";

const AllProd = () => {
  let allProdApi = allProd;
  let [products, setProducts] = useState([]);
  let [showButton, setShowButton] = useState(true);
  let [productsToShow, setProductsToShow] = useState(12);

  let handleLoadMore = () => {
    setProductsToShow(products.length);
    setShowButton(false);
  };
 

  
  let getAllProd = () => {
    axios
      .get(allProdApi)
      .then((res) => {
        //alert("Product fetched");
        //console.log(res, "Products");
        //console.log(res.data.products);
        setProducts(res.data.products);
      })
      .catch((err) => {
        alert("Error to fetch");
        console.log("Fetching err", err);
      });
  };
  useEffect(() => {
    getAllProd();
  }, [setProducts]);

  if (products.length < 1) {
    return <h2>Products Loading....</h2>;
  }

  return (
    <Container>
      <Row>
        <h2 className="m-2">Featured Products</h2>
      </Row>
      <Row>
        {products.slice(0, productsToShow).map((prod) => (
          <Col sm={3} className=" m-3">
            <Card style={{ width: "18rem" }} className="m-3">
              <Card.Img variant="top" src={prod.thumbnail} />
              <Card.Body>
                <Card.Title>{prod.title}</Card.Title>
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
                  to={`products/${prod.category}/${prod.id}`}
                  className="btn btn-primary"
                >
                  Details
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      <div className="m-3">
        {showButton && (
          <Button variant="warning" onClick={handleLoadMore}>
            Load More
          </Button>
        )}
      </div>
    </Container>
  );
};

export default AllProd;
