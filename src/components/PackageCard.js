import React from 'react'
import { useNavigate } from 'react-router-dom';


const PackageCard = (props) => {
  // let data = props;
  let navigate = useNavigate();

  const booking = () => {
    // localStorage.setItem("Booking",JSON.stringify(props));
    navigate("/BookingForm", { state: props });
  }


  return (
    <div className="col-md-7 card d-flex flex-row mb-3 mx-auto">
      <div className="card-img border-rounded" style={{ flex: 1 }}>
        <img
          src={`pic/${props.pic}`}
          alt="title"
          className="img-fluid"
          style={{ height: "100%", objectFit: "cover" }}
        />
      </div>
      <div className="card-body" style={{ flex: 2 }}>
        <h5 className="card-title">Trip to {props.goingto}</h5>
        <p className="card-text">{props.description}</p>
      </div>
      <div className="card-body" style={{ flex: 1 }}>
        <h4 className="card-title">Rs {props.package}</h4>
        <p className="card-text">Per Person on twin sharing</p>
        <button className='btn btn-danger px-4 mt-4' onClick={booking}>Book</button>
      </div>
    </div>
  )
}

export default PackageCard
