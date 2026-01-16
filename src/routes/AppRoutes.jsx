import { Routes, Route } from 'react-router-dom';

import Package from "../components/Package"
import BookingForm from "../pages/BookingForm"
import HomePage from "../pages/HomePage"
import Login from "../pages/Login"
import Register from "../pages/Register"
import ViewBooking from "../pages/ViewBooking"

const AppRoutes = () => {
  return (
    <div>
      <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/package" element={<Package />} />
            <Route path="/BookingForm" element={<BookingForm />} />
            <Route path="/ViewBooking" element={<ViewBooking />} />
            <Route path="/*" element={<h2 align="center">Error 404 page not Found</h2>} />
        </Routes>
    </div>
  )
}

export default AppRoutes
