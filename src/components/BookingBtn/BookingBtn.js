import React, { useState } from 'react';
import Flights from './Flights';
import Hotels from './Hotels';
import Bus from './Bus';
import Trains from './Trains';
import Cabs from './Cabs';
import Holidays from './Holidays';

export default function BookingBtn() {
  const [btnColor, setBtnColor] = useState(1);
  const [select, setSelect] = useState(1)

  const handleButtonClick = (para) => {
    setBtnColor(para);
    setSelect(para);
  };



  return (
    <>
      <div className="container mt-5 bg-light border-bottom p-4 rounded-top shadow">
        <div className="row justify-content-between">
          <div className="col-md-12 nav justify-content-around">
            {[
              { id: 1, label: 'Holidays' },
              { id: 2, label: 'Flights' },
              { id: 3, label: 'Hotels' },
              { id: 4, label: 'Bus' },
              { id: 5, label: 'Trains' },
              { id: 6, label: 'Cabs' },
            ].map((item) => (
              <button
                key={item.id}
                className={`btn px-5 ${btnColor === item.id ? 'btn-success' : 'btn-warning'}`}
                onClick={() => handleButtonClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {
        select === 1 ? <Holidays /> : select === 2 ? <Flights /> : select === 3 ? <Hotels />
          : select === 4 ? <Bus /> : select === 5 ? <Trains /> : select === 6 ? <Cabs /> : null
      }
    </>
  );
}
