import React from 'react'
import HeaderPage from './Header'
import BookingBtn from './BookingBtn/BookingBtn'
import CarouselPage from './Carousel'
import About from './About'
import Footer from './Footer'




const HomePage = () => {

  return (
    <>
      <HeaderPage />
      <CarouselPage />
      <BookingBtn />
      <About />
      <Footer />
    </>
  )
}

export default HomePage
