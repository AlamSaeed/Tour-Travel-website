import React, { useEffect, useState } from 'react';
import PackageCard from './PackageCard'
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';

const Package = () => {

  const [packageData, setPackageData] = useState([]);
  const [cardCount, setCardCount] = useState(0);
  const location = useLocation();
  const userData = location.state;

  useEffect(() => {
    // Scroll to the top of the page on component mount
    // window.scrollTo(0, 0);

    axios
      .get("http://localhost:4000/HolidayPackage")
      .then(res => setPackageData(res.data))
  }, []);

  useEffect(() => {
    // Count the number of matching cards when data or userData changes
    const count = packageData.filter(item =>
      item.goingto.toLowerCase() === userData.option2.toLowerCase()
    ).length;
    setCardCount(count);
  }, [packageData, userData]);


  return (

    <>
      <div className="container-fluid bg-success mb-5">
        <div className="row justify-content-center">
          <div className='col-md-7 p-3 text-white d-flex justify-content-between'>
            <h3>{cardCount} Package Available</h3>
            <div className='col-md-4 d-flex justify-content-end '>
              <Link to="/" className="nav-link text-warning"><h5>Home</h5></Link>
            </div>
          </div>
        </div>
      </div>
      {
        packageData.map((item) =>

          (item.goingto).toLowerCase() == (userData.option2).toLowerCase() ?
            <PackageCard key={item.id} pic={item.pic} description={item.description} goingto={item.goingto} package={item.package} />
            : null
        )
      }
    </>
  )
}
export default Package
