import React, { useState } from 'react';
import Flights from './Flights';
import Hotels from './Hotels';
import Bus from './Bus';
import Trains from './Trains';
import Cabs from './Cabs';
import Holidays from './Holidays';

export default function BookingBtn() {
  const [btnColor, setBtnColor] = useState(1);
  const [select, setSelect] = useState(1);

  const handleButtonClick = (para) => {
    setBtnColor(para);
    setSelect(para);
  };

  const buttons = [
    { id: 1, label: 'Holidays' },
    { id: 2, label: 'Flights' },
    { id: 3, label: 'Hotels' },
    { id: 4, label: 'Bus' },
    { id: 5, label: 'Trains' },
    { id: 6, label: 'Cabs' },
  ];

  return (
    <>
      <div className="container mt-4 bg-light border-bottom p-3 p-md-4 rounded-top shadow">
        <div className="row g-2 g-md-3">
          {buttons.map((item) => (
            <div
              key={item.id}
              className="col-6 col-md-4 col-lg-2"
            >
              <button
                className={`btn w-100
                  ${btnColor === item.id ? 'btn-success' : 'btn-warning'}
                  py-2`}
                onClick={() => handleButtonClick(item.id)}
              >
                {item.label}
              </button>
            </div>
          ))}
        </div>
      </div>

      {select === 1 && <Holidays />}
      {select === 2 && <Flights />}
      {select === 3 && <Hotels />}
      {select === 4 && <Bus />}
      {select === 5 && <Trains />}
      {select === 6 && <Cabs />}
    </>
  );
}
