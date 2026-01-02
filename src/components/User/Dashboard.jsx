import React from "react";
import { useNavigate } from "react-router-dom";
import { profileEnd } from "../../api/api";
import { useState, useEffect } from "react";
import axiosInstance from "../../api/axiosInstance/axiosInstance";
import "../css/Dashboard.css";

import { useForm } from "react-hook-form";
const Dashboard = () => {
  const [isDisabled, setIsDisabled] = useState(true);
  const form = useForm();
  const { register, handleSubmit, formState, reset } = form;
  const { errors } = formState;
  let [userDet, setUserDet] = useState({
    first_name: "",
    last_name: "",
    email: "",
  });
  let getUserData = () => {
    axiosInstance
      .get(profileEnd)
      .then((res) => {
        console.log(res.data);
        if (res.data.status == 200) {
          setUserDet({
            first_name: res.data.data.first_name,
            last_name: res.data.data.last_name,
            email: res.data.data.email,
          });
        }
      })
      .catch((err) => console.log(err));
  };
  useEffect(() => {
    getUserData();
  }, [setUserDet]);
  console.log(userDet);
  const navigate = useNavigate();
  const logOut = () => {
    sessionStorage.clear();
    //sessionStorage.removeItem("tokenValue");
    navigate("/login");
  };
  const submitHandler = (data) => {
    console.log("Submitted Data : ", data);
    let formValue = {
      first_name: data.first_name,
      first_name: data.first_name,

      email: data.email,
    };

    axiosInstance
      .put(`${userEnd}/${id}`, formValue)
      .then((response) => {
        console.log("Product updated successfully:", response.data);
        navigate("/");
      })
      .catch((error) => {
        console.error("Error updating product:", error);
      });
  };
  const handleDelete = () => {
    if (!user || !user.id) return;

    axiosInstance
      .delete(`${USERS_URL}/${user.id}`)
      .then(() => {
        navigate("/");
      })
      .catch((err) => {
        console.error("Error deleting user:", err);
        alert("Failed to delete user. Please try again.");
      });
  };
  return (
    <div className="dashboard-container">
      <div>
        <img
          className="dashboard-img"
          src="../../../public/assets/profile.avif"
          alt=""
        />
        <span className="span-txt">
          Hello, {userDet.first_name} {userDet.last_name}
        </span>
      </div>
      <div>
        <span className="span-txt">Personal Information</span>
        <button className="edit-btn" onClick={() => setIsDisabled(!isDisabled)}>
          Edit
        </button>
        <form className="regForm" onSubmit={handleSubmit(submitHandler)}>
          <input
            className="reg-input"
            type="text"
            value={userDet.first_name}
            id="first_name"
            {...register("first_name", {
              required: {
                value: true,
                message: "* User name is required",
              },
            })}
            autoComplete="off"
          />
          <p className="errText">{errors.first_name?.message}</p>
          <input
            className="reg-input"
            type="text"
            id="last_name"
            value={userDet.last_name}
            {...register("last_name", {
              required: {
                value: true,
                message: "* User name is required",
              },
            })}
            autoComplete="off"
          />
          <p className="errText">{errors.last_name?.message}</p>

          {/* <label htmlFor="email">Email id : </label> */}
          <input
            className="reg-input"
            type="email"
            value={userDet.email}
            id="email"
            {...register("email", {
              required: {
                value: true,
                message: "* Email is required",
              },
            })}
          />
          <p className="errText">{errors.email?.message}</p>

          <p className="errText">{errors.password?.message}</p>

          <button disabled={isDisabled} className="submit-btn" type="submit">
            Submit
          </button>
        </form>
        <button className="del-btn" onClick={handleDelete}>
          Delete Account
        </button>
      </div>
      <button className="dashboardButton" onClick={logOut}>
        Log Out
      </button>
    </div>
  );
};

export default Dashboard;
