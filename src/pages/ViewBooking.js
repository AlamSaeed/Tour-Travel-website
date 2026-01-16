import React, { useState, useEffect } from 'react';
import axios from "axios";

export default function ViewBooking() {

    const [details, setDetails] = useState([]);
    const [activeUser, setActiveUser] = useState(null);

    useEffect(() => {
        axios.get("http://localhost:4000/BookingDetails")
            .then(res => setDetails(res.data))
            .catch(err => console.error(err));

        axios.get("http://localhost:4000/activeUser")
            .then(res => setActiveUser(res.data[0]))
            .catch(err => console.error(err));
    }, []);

    const deleteRecords = (id) => {
        if (window.confirm("Are you sure you want to cancel this booking?")) {
            axios.delete(`http://localhost:4000/BookingDetails/${id}`)
                .then(() => {
                    alert("Booking Cancelled");
                    setDetails(prev => prev.filter(item => item.id !== id));
                })
                .catch(err => console.error(err));
        }
    };

    return (
        <>
            {/* Booking Table */}
            <div className="container-fluid d-flex justify-content-center mt-5">
                <div className="col-md-9 table-responsive">
                    <h1 className="text-success mb-3">My Bookings</h1>

                    <table className="table table-bordered">
                        <thead className="table-success">
                            <tr>
                                <th>Name</th>
                                <th>Mobile</th>
                                <th>Email</th>
                                <th>Destination</th>
                                <th>Package</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {activeUser &&
                                details
                                    .filter(item => item.loginid === activeUser.id)
                                    .map(item => (
                                        <tr key={item.id}>
                                            <td>{item.name}</td>
                                            <td>{item.mobile}</td>
                                            <td>{item.email}</td>
                                            <td>{item.destination}</td>
                                            <td>₹ {item.package}</td>
                                            <td>
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => deleteRecords(item.id)}
                                                >
                                                    Cancel
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
