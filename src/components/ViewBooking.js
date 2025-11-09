import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';
import axios from "axios";

export default function ViewBooking() {

    const [details, setDetails] = useState([]);
    const [activeUser, setActiveUser] = useState([])

    function FetchData() {
        axios.get(" http://localhost:4000/BookingDetails")
            .then((res) => setDetails(res.data))
        axios.get("http://localhost:4000/activeUser")
            .then((res) => setActiveUser(res.data[0]))
    }

    useEffect(() => {
        FetchData();
    }, [])

    const deleteRecords = (id) => {
        if (window.confirm("Are you sure?")) {
            axios
                .delete("http://localhost:4000/BookingDetails/" + id)
                .then((res) => { alert("Booking Canciled"); FetchData(); })
                .catch(err => console.log(err))
        }
    }

    return (
        <>
            <div className="container-fluid bg-success mb-5">
                <div className="row p-3 text-white ">
                    <div className='col-md-4 d-flex justify-content-end '>
                        <Link to="/" className="nav-link text-danger "><h5>Home</h5></Link>
                    </div>
                </div>
            </div>

            <div className='container-fluid d-flex justify-content-center mt-5'>
                <div className='col-md-9'>
                    <h1 className='text-success'>My Bookings</h1>
                    <table className="table" style={{ tableLayout: "fixed", border: "2px solid #ccc" }}>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Mobile Number</th>
                                <th>Email Id</th>
                                <th>Destination</th>
                                <th>Package</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                details.map((item) =>
                                    item.loginid === activeUser.id ?
                                        <tr key={item.id}>
                                            <td>{item.name}</td>
                                            <td>{item.mobile}</td>
                                            <td>{item.email}</td>
                                            <td>{item.destination}</td>
                                            <td>Rs. {item.package}</td>
                                            <td><button className="btn btn-danger" onClick={() => deleteRecords(item.id)}>Cancil Booking</button></td>
                                        </tr> : null
                                )
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </>)
}