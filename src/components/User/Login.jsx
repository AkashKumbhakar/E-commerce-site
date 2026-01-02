import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
 import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom';
import '../css/Login.css'
import axiosInstance from '../../api/axiosInstance/axiosInstance';
import { loginEnd} from '../../api/api';

const Login = () => {
    const form = useForm();
    
    
        const {register, handleSubmit, formState} = form;
        const {errors} = formState;
    
        const loginHandler = (data)=>{
            console.log("Form Submitted : ", data);
            
    
            let loginData={
                email : data.email,
                password : data.password,
            }
        
         axiosInstance.post(loginEnd,loginData,{
          headers : {
            "Content-Type" : "application/json"
          },
        }).then((res) => {
           console.log(res);
          
          
           if(res.data.status == 200){
        
         Swal.fire({
                icon: 'success',
                title: 'Data Submitted!',
                text: res.data.message,
            });
            sessionStorage.setItem("tokenValue",res.data.token)
            navigate('/');
          }
           if(res.data.status == 201){
             Swal.fire({
                icon: 'error',
                title: 'Submission Failed',
                text: res.data.message,
                
             });
             
          }
      })
      .catch((error) => {
        Swal.fire({
                icon: 'error',
                title: 'Submission Failed',
                
                text: 'There was an error submitting your data. Please try again.',
              });
       });
        
    }
        
      
    const navigate = useNavigate();
        const RegistrationButtonClick = () => {
            navigate('/registration'); 
          };
  return (
    <div className='login-container'>
        <h2 className='pb-4'>Login</h2>
        <img className='login-img' src="../../../public/assets/login.png" alt="" />
          <form className='loginForm' onSubmit={handleSubmit(loginHandler)}>
                {/* <label>Email : </label> */}
                <input className='loginInput' type="email" placeholder="Email" {...register("email")}/>
                {/* <label>Password : </label> */}
                <input className='loginInput' type="password" placeholder="Password" {...register("password")}/>
                
                <button className='loginButton' type="submit">Submit</button>
                <button className='loginButton' type="button" onClick={RegistrationButtonClick} >Don't have an account? Register</button>
              </form>

    </div>
  )
}

export default Login