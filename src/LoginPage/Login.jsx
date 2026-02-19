import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../LoginPage/Login.css'

function Login() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // validate form
  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  // handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert("Form submitted successfully");
      console.log(formData);

      // reset form
      setFormData({ name: "", email: "", password: "" });

      // navigate to home page
      navigate("/home");
    }
  };

  return (
    <div className="login">
      <div className="login-page" style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>LOGIN</h2>
      <form onSubmit={handleSubmit} className="table-details">
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter a Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        </div>

        <div>
          <label>Email</label>
          <input
            type="text"
            name="email"
            placeholder="Enter a Email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter a Password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
        </div>

        <button type="submit" style={{ marginTop: "10px" }}>
          Submit
        </button>
      </form>
    </div>
    </div>
  );
}

export default Login

// import React, { useState } from "react";
// import {
//   MDBBtn,
//   MDBContainer,
//   MDBRow,
//   MDBCol,
//   MDBCard,
//   MDBCardBody,
//   MDBInput,
//   MDBIcon,
// } from "mdb-react-ui-kit";
// import { useNavigate } from "react-router-dom"; // ✅ import

// function Login() {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });
//   const [errors, setErrors] = useState({});
//   const navigate = useNavigate(); // ✅ hook

//   // handle input change
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // validate form
//   const validate = () => {
//     let newErrors = {};
//     if (!formData.email) {
//       newErrors.email = "Email is required";
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = "Email is invalid";
//     }

//     if (!formData.password) {
//       newErrors.password = "Password is required";
//     } else if (formData.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters";
//     }

//     return newErrors;
//   };

//   // handle submit
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const validationErrors = validate();
//     setErrors(validationErrors);

//     if (Object.keys(validationErrors).length === 0) {
//       alert("Login Successful ✅");
//       console.log(formData);

//       // ✅ Navigate to Home page
//       navigate("/home");

//       // reset form
//       setFormData({ email: "", password: "" });
//     }
//   };

//   return (
//     <MDBContainer fluid>
//       <MDBRow className="d-flex justify-content-center align-items-center h-100">
//         <MDBCol col="12">
//           <MDBCard
//             className="bg-dark text-white my-5 mx-auto"
//             style={{ borderRadius: "1rem", maxWidth: "400px" }}
//           >
//             <MDBCardBody className="p-5 d-flex flex-column align-items-center mx-auto w-100">
//               <h2 className="fw-bold mb-2 text-uppercase">Login</h2>
//               <p className="text-white-50 mb-5">
//                 Please enter your login and password!
//               </p>

//               {/* Email */}
//               <MDBInput
//                 wrapperClass="mb-2 w-100"
//                 labelClass="text-white"
//                 label="Email address"
//                 id="email"
//                 type="email"
//                 size="lg"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//               />
//               {errors.email && (
//                 <p style={{ color: "red", fontSize: "13px", textAlign: "left", width: "100%" }}>
//                   {errors.email}
//                 </p>
//               )}

//               {/* Password */}
//               <MDBInput
//                 wrapperClass="mb-2 w-100"
//                 labelClass="text-white"
//                 label="Password"
//                 id="password"
//                 type="password"
//                 size="lg"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//               />
//               {errors.password && (
//                 <p style={{ color: "red", fontSize: "13px", textAlign: "left", width: "100%" }}>
//                   {errors.password}
//                 </p>
//               )}

//               <p className="small mb-3 pb-lg-2">
//                 <a className="text-white-50" href="#!">
//                   Forgot password?
//                 </a>
//               </p>

//               <MDBBtn
//                 outline
//                 className="mx-2 px-5"
//                 color="white"
//                 size="lg"
//                 onClick={handleSubmit}
//               >
//                 Login
//               </MDBBtn>

//               {/* Social Login */}
//               <div className="d-flex flex-row mt-3 mb-5">
//                 <MDBBtn tag="a" color="none" className="m-3" style={{ color: "white" }}>
//                   <MDBIcon fab icon="facebook-f" size="lg" />
//                 </MDBBtn>
//                 <MDBBtn tag="a" color="none" className="m-3" style={{ color: "white" }}>
//                   <MDBIcon fab icon="twitter" size="lg" />
//                 </MDBBtn>
//                 <MDBBtn tag="a" color="none" className="m-3" style={{ color: "white" }}>
//                   <MDBIcon fab icon="google" size="lg" />
//                 </MDBBtn>
//               </div>

//               <p className="mb-0">
//                 Don’t have an account?{" "}
//                 <a href="#!" className="text-white-50 fw-bold">
//                   Sign Up
//                 </a>
//               </p>
//             </MDBCardBody>
//           </MDBCard>
//         </MDBCol>
//       </MDBRow>
//     </MDBContainer>
//   );
// }

// export default Login;
