import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
// import HeaderPage from "./Header";

export default function LoginPage() {
    let navigate = useNavigate();

    const [user, setUser] = useState({
        username: "",
        password: "",
    });

    //input Headler
    const inputHandler = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    //submit data
    const LoginUser = (e) => {
        e.preventDefault();
        axios
            .get("http://localhost:4000/register")
            .then((res) => {
                var result = res.data;

                //js flag
                let status = false;
                result.forEach((userinfo) => {
                    if (
                        userinfo.username === user.username &&
                        userinfo.password === user.password
                    ) {
                        status = true;
                        // localStorage.setItem("info",JSON.stringify(userinfo));
                        axios.post("http://localhost:4000/activeUser", userinfo);
                    }
                });

                if (status) {
                    //alert("Authorized User")
                    navigate("/");
                } else {
                    alert("wrong username or password");
                }
            })
            .catch((err) => {
                console.log(err);
            });
    };

    return (
        <>
            {/* <h1>saeed</h1> */}
            <div className="conatiner mt-5">
                <form onSubmit={LoginUser}>
                    <div className="row justify-content-center">
                        <div className="col-md-4 p-4 bg-warning shadow text-center">
                            <h3>Login From</h3>

                            <div className="mb-3"> 
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="UserName"
                                    name="username"
                                    value={user.username}
                                    onChange={inputHandler}
                                />
                            </div>

                            <div className="mb-3">
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Password"
                                    name="password"
                                    value={user.password}
                                    onChange={inputHandler}
                                />
                            </div>

                            <div className="mb-3">
                                <button className="btn btn-primary">Login</button>
                            </div>
                            <div className="mb-3">
                                New User !<Link to="/register">Register Here</Link>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
}
