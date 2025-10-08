import Script from 'next/script'
import React from 'react'

export default function Navbar() {
  return (
    <div>
      <>
  <meta charSet="utf-8" />
  <title>LifeSure - Life Insurance Website Template</title>
  <meta content="width=device-width, initial-scale=1.0" name="viewport" />
  <meta content="" name="keywords" />
  <meta content="" name="description" />
  {/* Google Web Fonts */}
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
  <link
    href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Inter:slnt,wght@-10..0,100..900&display=swap"
    rel="stylesheet"
  />
  {/* Icon Font Stylesheet */}
  <link
    rel="stylesheet"
    href="https://use.fontawesome.com/releases/v5.15.4/css/all.css"
  />
  <link
    href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.4.1/font/bootstrap-icons.css"
    rel="stylesheet"
  />
  {/* Libraries Stylesheet */}
  <link rel="stylesheet" href="lib/animate/animate.min.css" />
  <link href="lib/lightbox/css/lightbox.min.css" rel="stylesheet" />
  <link href="lib/owlcarousel/assets/owl.carousel.min.css" rel="stylesheet" />
  {/* Customized Bootstrap Stylesheet */}
  <link href="css/bootstrap.min.css" rel="stylesheet" />
  {/* Template Stylesheet */}
  <link href="css/style.css" rel="stylesheet" />
  {/* Spinner Start */}
  <div
    id="spinner"
    className="show bg-white position-fixed translate-middle w-100 vh-100 top-50 start-50 d-flex align-items-center justify-content-center"
  >
    <div
      className="spinner-border text-primary"
      style={{ width: "3rem", height: "3rem" }}
      role="status"
    >
      <span className="sr-only">Loading...</span>
    </div>
  </div>
  {/* Spinner End */}
  {/* Topbar Start */}
  <div className="container-fluid topbar px-0 px-lg-4 bg-light py-2 d-none d-lg-block">
    <div className="container">
      <div className="row gx-0 align-items-center">
        <div className="col-lg-8 text-center text-lg-start mb-lg-0">
          
        </div>
       
      </div>
    </div>
  </div>
  {/* Topbar End */}
  {/* Navbar & Hero Start */}
  <div className="container-fluid nav-bar px-0 px-lg-4 py-lg-0">
    <div className="container">
      <nav className="navbar navbar-expand-lg navbar-light">
        <a href="#" className="navbar-brand p-0">
          <h1 className="text-primary mb-0">
            <i className="fab fa-slack me-2" /> 
          </h1>
          {/* <img src="img/logo.png" alt="Logo"> */}
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarCollapse"
        >
          <span className="fa fa-bars" />
        </button>
        <div className=" navbar-collapse" id="navbarCollapse">
          <div className="navbar-nav mx-0 mx-lg-auto">
            <a href=" /" className="nav-item nav-link active">
              หน้าหลัก
            </a>
            <a href="/service" className="nav-item nav-link">
              เกี่ยวกับคณะ              
            </a>
            <div className="nav-item dropdown">
              <a href="#" className="nav-link" data-bs-toggle="dropdown">   
                <span className="dropdown-toggle">                
                  <span className="dropdown-toggle">ภาควิชาสังคมศาสตร์</span>
</span>
              </a>
              <div className="dropdown-menu">
                <a href= "/feature" className="dropdown-item">
                  หลักสูตรนิติศาสตร์
                </a>
                <a href="/team" className="dropdown-item">
                  หลักสูตรรัฐประศาสนศาสตร์
                </a>
                <a href="/testimonial" className="dropdown-item">
                 หลักสูตรพลศึกษา
                </a>
              </div>
            </div>
            <a href="/contact" className="nav-item nav-link">
              ติดต่อ
            </a>
          </div>
        </div>
        <div className="d-none d-xl-flex flex-shrink-0 ps-4">
          <a
            href="#"
            className="btn btn-light btn-lg-square rounded-circle position-relative wow tada"
            data-wow-delay=".9s"
          >
            <i className="fa fa-phone-alt fa-2x" />
            <div className="position-absolute" style={{ top: 7, right: 12 }}>
              <span>
                <i className="fa fa-comment-dots text-secondary" />
              </span>
            </div>
          </a>
          <div className="d-flex flex-column ms-3">
            <span>ติดต่อด่วน</span>
            <a href="tel:+ 0123 456 7890">
              <span className="text-dark">042-725039</span>
            </a>
          </div>
        </div>
      </nav>
    </div>
  </div>
  {/* Navbar & Hero End */}
 
  {/* JavaScript Libraries */}
  <Script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.4/jquery.min.js"></Script>
        <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.0/dist/js/bootstrap.bundle.min.js"></Script>
        <Script src="lib/wow/wow.min.js"></Script>
        <Script src="lib/easing/easing.min.js"></Script>
        <Script src="lib/waypoints/waypoints.min.js"></Script>
        <Script src="lib/counterup/counterup.min.js"></Script>
        <Script src="lib/lightbox/js/lightbox.min.js"></Script>
        <Script src="lib/owlcarousel/owl.carousel.min.js"></Script>
        
  {/* Template Javascript */}
    <Script src="js/main.js"></Script>
</>

    </div>
  )
}
