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
    <h2 className='text-center my-5'>{cardCount} Package Available</h2>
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
