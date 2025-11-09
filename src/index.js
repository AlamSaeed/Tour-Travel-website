import React from 'react';
import ReactDOM from 'react-dom/client';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { BrowserRouter, Routes, Route, } from 'react-router-dom';

import HomePage from './components/HomePage';
import RegisterPages from './components/Register';
import LoginPage from './components/Login';
import Package from './components/Package';
import BookingForm from './components/BookingForm';
import ViewBooking from './components/ViewBooking';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<RegisterPages />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/package" element={<Package />} />
            <Route path="/BookingForm" element={<BookingForm />} />
            <Route path="/ViewBooking" element={<ViewBooking />} />
            <Route path="/*" element={<h2 align="center">Error 404 page not Found</h2>} />
        </Routes>
    </BrowserRouter>
);


