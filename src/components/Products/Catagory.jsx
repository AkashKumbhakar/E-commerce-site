import React, { useEffect, useState } from 'react'
import { prodCatapi } from '../../api/api'
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';

const Category = () => {
    let cataApi = prodCatapi;
    let [categories,setCategories] = useState([]);
    let getProdCat = ()=>{
        axios.get(cataApi).then((res)=>{
            //console.log("catagory",res);
            setCategories(res.data)
            
        }).catch((err)=>{
            console.log(err);
            
        })
    }
    useEffect(()=>{
        getProdCat()
    },[setCategories])
    //console.log(categories);
    
  return (
    <Container>
         <h2 className="m-2 pb-4">Category</h2>
        
       
      {categories.map((item) => (
        <p>
          <Link to={`/products/${item}`} style={{ textDecoration: "none" }}>
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </Link>{" "}
          
        </p>
      ))}
    </Container>
  )
}

export default Category