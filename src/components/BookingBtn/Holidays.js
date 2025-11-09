import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios'

export default function Holidays() {
  let navigate = useNavigate();
  const [activeUser, setActiveUser] = useState("")
  const [data, setData] = useState({
    option1: "",
    option2: "",
    option3: ""
  })
  useEffect(() => {
    axios
      .get("http://localhost:4000/activeUser")
      .then(res => setActiveUser(res.data))
  },[]);

  function handler(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  function submit(e) {
    e.preventDefault();

    if (!activeUser || activeUser.length === 0) {
      alert("Please login.");
      navigate("/login");
    }
    else { navigate("/Package", { state: data }) }
  }



  return (
    <>
      <div className="container bg-light rounded-bottom py-5 shadow">
        <form className="form-control bg-light border-0" onSubmit={submit}>
          <div className='row justify-content-between'>
            <div className="col-md-12 justify-content-between d-flex flex-wrap">

              <div>
                <label className='px-5'>Depart From</label>
                <select name="option1" value={data.option1} onChange={handler} className='form-control px-5 py-2 border-0 bg-light border-bottom' style={{ fontSize: "2rem", height: "3.5rem" }}>
                  <option value="" disabled>Select  </option>
                  <option value="New Delhi">New Delhi</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Jaipur">Jaipur</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Pune">Pune</option>
                  <option value="Kolkata">Kolkata</option>
                  <option value="Lucknow">Lucknow</option>
                  <option value="Ahemdabad">Ahemdabad</option>
                </select>
              </div>
              <div>
                <label className='px-5'>Going To</label>
                <select name="option2" value={data.option2} onChange={handler} className='form-control px-5 py-2  border-0 bg-light border-bottom' style={{ fontSize: "2rem", height: "3.5rem" }}>
                  <option value="" disabled>Select  </option>
                  <option value="maldives">maldives</option>
                  {/* <option value="Andaman & Nicobar">Andaman & Nicobar</option> */}
                  <option value="Dubai" >Dubai</option>
                  {/* <option value="Kerala" >Kerala</option> */}
                  <option value="Himanchal Pradesh">Himanchal Pradesh</option>
                  {/* <option value="North East India">North East India</option> */}
                  <option value="Russia">Russia</option>
                  <option value="Kashmir">Kashmir</option>
                  {/* <option value="South Africa">South Africa</option> */}
                  <option value="mauritius">mauritius</option>
                </select>
              </div>
              <div>
                <label className='px-5'>Month of Travel(Optional)</label>
                <select name="option3" value={data.option3} onChange={handler} className='form-control px-5 py-2  border-0 bg-light border-bottom' style={{ fontSize: "2rem", height: "3.5rem" }}>
                  <option value="" disabled>Select  </option>
                  <option value="February 2025">February 2025</option>
                  <option value="March 2025">March 2025</option>
                  <option value="April 2025">April 2025</option>
                  <option value="May 2025">May 2025</option>
                  <option value="June 2024">June 2025</option>
                  <option value="January 2025">July 2025</option>
                </select>
              </div>
              <button className='btn btn-danger px-4 mt-4'>Search</button>
            </div>
          </div>
        </form>
      </div>
    </>
  )
}