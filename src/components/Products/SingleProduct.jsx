import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { orderApi, singleProd } from "../../api/api";
import Rating from "../Rating";

import {
  Container,
  Row,
  Col,
  Table,
  Breadcrumb,
  Button,
} from "react-bootstrap";

import { Link } from "react-router-dom";
import Category from "./Catagory";
const SingleProduct = () => {
  let { item, id } = useParams();
  let api = singleProd + "/" + id;
  //console.log(api);

  let [product, setProduct] = useState({});
  let getProd = () => {
    axios
      .get(api)
      .then((res) => {
        //alert("Product fetched");
        //console.log(res,"Products");
        console.log(res.data);
        setProduct(res.data);
      })
      .catch((err) => {
        alert("Error to fetch");
        console.log("Fetching err", err);
      });
  };

  useEffect(() => {
    getProd();
  }, [setProduct]);
  
  
  let CartValue = {
      prodId: product.id,
      name: product.title,
      quantity: product.minimumOrderQuantity,
      imgage: product.thumbnail,
      price: (
                  product.price -
                  (product.price * product.discountPercentage) / 100
                ).toFixed(2)
    };
  const addToCart=()=>{
    console.log(CartValue);
    localStorage.setItem('CartV', JSON.stringify(CartValue))
    axios.post(orderApi,CartValue)
    .then((res)=>{
      console.log(res);}
    ).catch((err)=>{
      console.log(err);
      
    })
    
  }

  const [rating, setRating] = useState(0);
  return (
    <Container>
      <Row>
        <Col sm={2}>
          <Category></Category>
        </Col>
        <Col sm={10}>
          <Row className="m-3">
            <Breadcrumb>
              <Breadcrumb.Item>
                <Link to={"/"}>Home</Link>
              </Breadcrumb.Item>

              <Breadcrumb.Item>
                <Link to={`/products/${product.category}`}>
                  {item.charAt(0).toUpperCase() + item.slice(1)} Products
                </Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item active>{product.title} </Breadcrumb.Item>
            </Breadcrumb>
          </Row>
          <Row>
            <div className="p-4">
              <h2>
                Category : {product.category} <br /> Brand : {product.brand}{" "}
              </h2>
              <h4 className="mt-5">{product.title}</h4>
              <img
                src={product.thumbnail}
                alt={product.title}
                width="400px"
                height="400px"
              />
              <p style={{ fontSize: `25px` }}>
                <b>Price : </b> $
                {(
                  product.price -
                  (product.price * product.discountPercentage) / 100
                ).toFixed(2)}{" "}
                &nbsp; <s> ${product.price} </s> &nbsp;{" "}
                {product.discountPercentage?.toFixed(2)}% off
                <Button className="m-3" variant="warning" size="lg">
                  Buy Now
                </Button>
                
                  <Button variant="info" size="lg" onClick={addToCart}>
                    Add to Cart
                  </Button>
                
              </p>
              <Rating rating={product.rating} setRating={setRating} />
              <p>
                {" "}
                <b>{product.availabilityStatus}</b>
                <br /> <b>About : </b> {product.description} <br />
                <b>Stock : </b>
                {product.stock} <br /> <b>Minimum Order Quantity : </b>{" "}
                {product.minimumOrderQuantity} ({product.shippingInformation}){" "}
                <br /> ------ {product.returnPolicy} ------ <br />{" "}
                <b>{product.warrantyInformation}</b>{" "}
              </p>
              <div>
                <Table striped bordered hover>
                  <tbody>
                    <tr>
                      <td>
                        <b>Brand</b>
                      </td>
                      <td>{product.brand}</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Sku</b>
                      </td>
                      <td>{product.sku}</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Weight</b>
                      </td>
                      <td>{product.weight}</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Dimensions</b>
                      </td>
                      <td>
                        {" "}
                        {product.dimensions?.width} *{" "}
                        {product.dimensions?.height} *{" "}
                        {product.dimensions?.depth}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Created At</b>
                      </td>
                      <td> {product.meta?.createdAt} </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Updated At</b>
                      </td>
                      <td> {product.meta?.updatedAt} </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Barcode</b>
                      </td>
                      <td> {product.meta?.barcode} </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Qr Code</b>
                      </td>
                      <td>
                        {" "}
                        <img
                          src={product.meta?.qrCode}
                          alt="Error"
                          width="150px"
                          height="150px"
                        />{" "}
                      </td>
                    </tr>
                  </tbody>
                </Table>
              </div>
              <h4>Reviews : </h4>
              {product.reviews?.map((rev) => (
                <>
                  <p>
                    {" "}
                    <b>Comment : </b> {rev.comment} <br />{" "}
                  </p>
                  <Rating rating={rev.rating} setRating={setRating} /> <br />{" "}
                  <b>Date : </b> {rev.date} <br />{" "}
                  <p>
                    <b>Name : </b> {rev.reviewerName} <br /> <b> Email : </b>{" "}
                    {rev.reviewerEmail}{" "}
                  </p>
                </>
              ))}
            </div>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default SingleProduct;
