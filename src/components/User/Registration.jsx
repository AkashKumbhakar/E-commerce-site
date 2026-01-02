
import { useForm } from 'react-hook-form'
import Swal from 'sweetalert2'
import '../css/Registration.css'
import { useNavigate } from 'react-router-dom';
import { regEnd } from '../../api/api';
import axiosInstance from '../../api/axiosInstance/axiosInstance';

const Registration = () => {
  const navigate = useNavigate();
    const form = useForm();
    const {register, handleSubmit, formState} = form;
    const {errors} = formState;

    const submitHandler = (data)=>{
        console.log("Form Submitted : ", data);
        

        let formdata = new FormData();
        formdata.append("first_name", data.firstname);
        formdata.append("last_name",data.lastname);
        formdata.append("email",data.email);
        formdata.append("password",data.password);
        
        

         axiosInstance.post(regEnd,formdata, {
          headers : {
            "Content-Type" : "application/form_data"
          },
         }).then((res) => {
           console.log(res);
          if(res.data.status == 200){
        
        
        Swal.fire({
                icon: 'success',
                title: 'Data Submitted!',
                text: 'Your information has been successfully saved.',
            });
            navigate('/login');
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
        console.log(error);
        
        Swal.fire({
                icon: 'error',
                title: 'Submission Failed',
                text: 'There was an error submitting your data. Please try again.',
            });
       });
        
    }
    
    const LoginButtonClick = () => {
        navigate('/login'); 
      };
      
  return (

    <div className="reg-container" >
        
    <h2 >User Registration</h2><br/>
    <form className='regForm' onSubmit={handleSubmit(submitHandler)}>
      
      
       
      {/* <label htmlFor="fname">First Name: </label> */}
      <input className="reg-input" type="text" placeholder="First Name" id="firstname" {...register("firstname",{
        required: {
            value:true,
            message:"* First name is required",
        },
        minLength: {
            value:3,
            message:"* Minimum 3 lengths required"
        }
      })} autoComplete='off' />
      <p>{errors.firstname?.message}</p>

      {/* <label htmlFor="lname">Last Name: </label> */}
      <input className="reg-input" type="text" placeholder="Last Name" id="lastname" {...register("lastname",{
        required: {
            value: true,
            message: "* Last name is required"
        },
        minLength: {
            value:3,
            message: "* Last name is required"
        }
      })} autoComplete='off' />
      <p>{errors.lastname?.message}</p>
      {/* <input className="reg-input" type="number" placeholder="Mobile Number" id="phone" {...register("phone",{
        required: {
            value: true,
            message: "* Mobile Number is required"
        },
        minLength: {
            value:10,
            message: "* Invalid Mobile Number"
        }
      })} autoComplete='off' /> */}
      <p>{errors.lastname?.message}</p>
      {/* <label htmlFor="email">Email id : </label> */}
      <input className="reg-input" type="email" placeholder="Email" id="email" {...register("email",{
        required:{
            value:true,
            message: "* Email is required"
        },
        pattern:{
            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            message: "* Wrong pattern"
        }
      })}/>
      <p>{errors.email?.message}</p>
      {/* <label htmlFor="password">Password : </label> */}
      <input className="reg-input" type="password" placeholder="Password" id="password" {...register("password",{
        required:{
            value:true,
            message: "* Password is required"
        },
        pattern:{
            value: /^(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9])(?=.*[a-z]).{4,12}$/,
            message: "* Wrong pattern"
        }
      })} /> 
      <p>{errors.password?.message}</p>
      
    
      <button className='reg-button' type="submit">Create Account</button>
      <button className='reg-button' type="button" onClick={LoginButtonClick} >Already a User? Sign in</button>
      
    </form>
    
    </div>
    
  )
}

export default Registration