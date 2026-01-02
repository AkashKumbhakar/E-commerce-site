import React from "react";
import { Button } from "react-bootstrap";
import Table from "react-bootstrap/Table";

const Cart = () => {
  let token = sessionStorage.getItem("tokenValue");
  //if (token == null) alert("You havn't Logged In");
  let cartValue = localStorage.getItem("CartV");
  console.log(cartValue);

  return (
    <div>
      {cartValue == null ? (
        <h4>No Item in the Cart </h4>
      ) : (
        <div>
          <Table>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Quantity</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  {/* <img src={cartValue.image} alt="" /> */}
                  {cartValue.name}
                </td>
                <td>{cartValue.quantity}</td>

                <td>{cartValue.price}</td>
              </tr>
            </tbody>
          </Table>
          <Button className="m-3" variant="warning">
            Buy Now
          </Button>
        </div>
      )}
    </div>
  );
};

export default Cart;
