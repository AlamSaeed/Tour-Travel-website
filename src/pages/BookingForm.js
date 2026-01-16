import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useLocation } from 'react-router-dom';

export default function BookingForm() {

    const location = useLocation();
    const props = location.state;
    let navigate = useNavigate();

    const [booking, setBooking] = useState({
        loginid: "",
        destination: props.goingto,
        package: props.package,
        name: "",
        email: "",
        mobile: ""
    });

    useEffect(() => {
        axios
            .get("http://localhost:4000/activeUser")
            .then(res => setBooking({ ...booking, loginid: res.data[0].id }))
    }, [])

    const inputHandler = (e) => {
        setBooking({ ...booking, [e.target.name]: e.target.value })
    }

    const Booked = (e) => {
        e.preventDefault();
        const { name, email, mobile } = booking;
        !name || !email || !mobile ? alert("Please enter Name,Email or Mobile")
            : axios.post("http://localhost:4000/BookingDetails", booking)
                .then(() => {
                    alert("Booking Confirmed");
                    navigate("/");

                }).catch(err => console.log(err))

    }
    return (<>
        <div className="container mt-5">
            <form onSubmit={Booked}>
                <div className="row justify-content-center">
                    <div className="col-md-4 p-4 bg-warning">

                        <h4>Booking Details-</h4>
                        <div className="mb-3">
                            <label >Destination</label>
                            <input type="text" className="form-control" name="destination" value={booking.destination} onChange={inputHandler} readOnly/>
                        </div>

                        <div className="mb-3">
                            <label>Package</label>
                            <input type="text" className="form-control" name="package" value={booking.package} onChange={inputHandler} readOnly/>
                        </div>
                        <div className="mb-3">
                            <label>Name</label>
                            <input type="text" placeholder="Enter Name" className="form-control" name="name" value={booking.name} onChange={inputHandler} />
                        </div>
                        <div className="mb-3">
                            <label>Email</label>
                            <input type="text" placeholder="Enter Email" className="form-control" name="email" value={booking.email} onChange={inputHandler} />
                        </div>

                        <div className="mb-3">
                            <label>Mobile</label>
                            <input type="text" placeholder="Enter Mobile" className="form-control" name="mobile" value={booking.mobile} onChange={inputHandler} />
                        </div>
                        <div className="mb-3">
                            <button className="btn btn-primary">Submit</button>
                        </div>
                    </div>
                </div>
            </form>
        </div>

    </>)
}
