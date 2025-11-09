import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
export default function RegisterPage(){
const[user,setUser]=useState({
    fname:"",
    email:"",
    mobile:"",
    username:"",
    password:""

});

//input handler
const InputHandler =(e)=>{
    setUser({...user,[e.target.name]:e.target.value})

}

 const RegisterUser = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/register", user);
      alert(res.data.message || "User registered successfully");

      // reset form (React way)
      setUser({ fname:"", email:"", mobile:"", username:"", password:"" });
    } catch (err) {
      let msg = err.response?.data?.message || "Something went wrong";
      alert(msg);
    }
  };





    return(<>
   <div className="container mt-5">
    <form onSubmit={RegisterUser} autoComplete="off">
    <div className="row justify-content-center">
        <div className="col-md-4 p-4 bg-warning text-center shadow">
            <h3>Register User</h3>
            <div className="mb-3">
                <input type="text" placeholder="Enter Your Name" className="form-control" name="fname" value={user?.fname} onChange={InputHandler}/>
            </div>

            <div className="mb-3">
                <input type="text" placeholder="Enter Your Email" className="form-control" name="email" value={user?.email} onChange={InputHandler}/>
            </div>

            <div className="mb-3">
                <input type="text" placeholder="Enter Your Mobile" className="form-control" name="mobile" value={user?.mobile} onChange={InputHandler}/>
            </div>

            <div className="mb-3">
                <input type="text" placeholder="UserName" className="form-control" name="username" value={user?.username} onChange={InputHandler}/>
            </div>

            <div className="mb-3">
                <input type="password" placeholder="Password" className="form-control" name="password" value={user?.password} onChange={InputHandler}/>
            </div>

            <div className="mb-3">
                <button className="btn btn-primary">Register</button>
            </div>
            <div className="mb-3 text-primary">
        <Link to="/login">Already Register?</Link>
            </div>
        </div>
    </div>
    </form>
   </div>
    </>)
}