import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import React, { useState, useEffect } from "react";

export default function HeaderPage() {
  const navigate = useNavigate();
  const [data1, setData1] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:4000/activeUser")
      .then((res) => {
        setData1(res.data);
      })
      .catch((err) => {
        console.error("Error fetching active user data:", err);
      });
  }, []);
  const Logout = () => { 
    axios
      .delete(`http://localhost:4000/activeUser/${data1[0].id}`)
      .then(() => {
        setData1("");
        console.log("User logged out successfully.");
        navigate("/"); // Navigate to login or home page
      })
      .catch((err) => {
        console.error("Error logging out:", err);
      });
  };

  return (
    <>
      <div className="container-fluid bg-light shadow py-3">
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              <h3>Tour & Travel</h3>
            </div>

            <div className="col-md-8">
              <ul className="nav justify-content-end">
                <li>
                  <Link to="/" className="nav-link text-success">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="" onClick={() => { window.scrollTo({ top: 910, behavior: "smooth", }) }} className="nav-link text-success">
                    About
                  </Link>
                </li>
                <li>
                  {/* <button className="nav-link text-success" onClick={aaaa}>Contact Us</button> */}
                  <Link to="" onClick={() => { window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth", }); }} className="nav-link text-success">
                    Contact Us
                  </Link>
                </li>
                {data1 == "" ? (
                  <li>
                    <Link to="/login">
                      <button className="btn btn-danger">Login</button>
                    </Link>
                  </li>
                ) : (
                  <li>
                    <Link
                      to="/Welcome"
                      className="nav-link dropdown-toggle"
                      data-bs-toggle="dropdown"
                    >
                      <button className="btn btn-warning px-3">
                        Hi {
                          data1[0].username
                        }
                      </button>
                    </Link>
                    <div className="dropdown-menu">
                      <Link to="/profile" className="dropdown-item">
                        Profile
                      </Link>
                      <Link to="/ViewBooking" className="dropdown-item">
                        My Booking
                      </Link>
                      <Link
                        to=""
                        className="dropdown-item"
                        onClick={Logout}
                      >
                        Logout
                      </Link>
                    </div>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
