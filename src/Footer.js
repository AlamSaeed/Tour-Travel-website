import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <>
      <footer className="container g-0 my-5 text-center text-lg-start text-dark bg-light rounded shadow">
        <section className="d-flex justify-content-between p-4 text-white bg-success">
          <div className="me-5">
            <span>Get connected with us on social networks:</span>
          </div>
          <div>
            <a href="" className="text-white me-4"><i className="fab fa-facebook-f" /></a>
            <a href="" className="text-white me-4"><i className="fab fa-twitter" /></a>
            <a href="" className="text-white me-4"><i className="fab fa-google" /></a>
            <a href="" className="text-white me-4"><i className="fab fa-instagram" /></a>
            <a href="" className="text-white me-4"><i className="fab fa-linkedin" /></a>
            <a href="" className="text-white me-4"><i className="fab fa-github" /></a>
          </div>
        </section>

        <section className="">
          <div className="container text-center text-md-start mt-5">
            <div className="row mt-3">
              <div className="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">
                <h6 className="text-uppercase fw-bold">Company name</h6>
                <hr className="mb-4 mt-0 d-inline-block mx-auto" style={{ width: 60, backgroundColor: "#7c4dff", height: 2 }} />
                <p>Here you can use rows and columns to organize your footercontent. Lorem ipsum dolor sit amet, consectetur adipisicingelit.</p>
              </div>
              <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
                <h6 className="text-uppercase fw-bold">Products</h6>
                <hr className="mb-4 mt-0 d-inline-block mx-auto" style={{ width: 60, backgroundColor: "#7c4dff", height: 2 }} />
                <p><a href="#!" className="text-dark">MDBootstrap</a></p>
                <p><a href="#!" className="text-dark">MDWordPress</a></p>
                <p><a href="#!" className="text-dark">BrandFlow</a></p>
                <p><a href="#!" className="text-dark">Bootstrap Angular</a></p>
              </div>
              <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
                <h6 className="text-uppercase fw-bold">Useful links</h6>
                <hr className="mb-4 mt-0 d-inline-block mx-auto" style={{ width: 60, backgroundColor: "#7c4dff", height: 2 }} />
                <p><a href="#!" className="text-dark">Your Account</a></p><p>
                  <a href="#!" className="text-dark">Become an Affiliate</a></p>
                <p><Link to="/admin" className="nav-link text-danger">
                  <u>Admin</u>
                </Link></p>
                <p><a href="#!" className="text-dark">Help</a></p>
              </div>
              <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
                <h6 className="text-uppercase fw-bold">Contact</h6>
                <hr className="mb-4 mt-0 d-inline-block mx-auto" style={{ width: 60, backgroundColor: "#7c4dff", height: 2 }} />
                <p><i className="fas fa-home mr-3" /> New York, NY 10012, US</p>
                <p><i className="fas fa-envelope mr-3" /> info@example.com</p>
                <p><i className="fas fa-phone mr-3" /> + 01 234 567 88</p>
                <p><i className="fas fa-print mr-3" /> + 01 234 567 89</p>
              </div>
            </div>
          </div>
        </section>
      </footer>
    </>

  )
}

export default Footer
