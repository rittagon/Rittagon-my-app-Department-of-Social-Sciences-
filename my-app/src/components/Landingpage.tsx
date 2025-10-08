import React from 'react'

export default function Landingpage() {
  return (
    <div>
       {/* Modal Search Start */}
  <div
    className="modal fade"
    id="searchModal"
    tabIndex={-1}
    aria-labelledby="exampleModalLabel"
    aria-hidden="true"
  >
    <div className="modal-dialog modal-fullscreen">
      <div className="modal-content rounded-0">
        <div className="modal-header">
          <h5 className="modal-title" id="exampleModalLabel">
            Search by keyword
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>
        <div className="modal-body d-flex align-items-center bg-primary">
          <div className="input-group w-75 mx-auto d-flex">
            <input
              type="search"
              className="form-control p-3"
              placeholder="keywords"
              aria-describedby="search-icon-1"
            />
            <span
              id="search-icon-1"
              className="btn bg-light border nput-group-text p-3"
            >
              <i className="fa fa-search" />
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Modal Search End */}
  {/* Carousel Start */}
  <div className="header-carousel owl-carousel">
    <div className="header-carousel-item bg-primary">
      <div className="carousel-caption">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-7 animated fadeInLeft">
              <div className="text-sm-center text-md-start">
                <h4 className="text-white text-uppercase fw-bold mb-4">
                  คณะศิลปศาสตร์และวิทยาการจัดการ
                </h4>
                <h1 className="display-1 text-white mb-4">
                  ภาควิชาสังคมศาสตร์
                </h1>
                
                
              </div>
            </div>
            <div className="col-lg-5 animated fadeInRight">
              <div className="calrousel-img" style={{ objectFit: "cover" }}>
                <img
                  src="img/carousel-2.png"
                  className="img-fluid w-100"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="header-carousel-item bg-primary">
      <div className="carousel-caption">
        <div className="container">
          <div className="row gy-4 gy-lg-0 gx-0 gx-lg-5 align-items-center">
            <div className="col-lg-5 animated fadeInLeft">
              <div className="calrousel-img">
                <img
                  src="img/carousel-2.png"
                  className="img-fluid w-100"
                  alt=""
                />
              </div>
            </div>
            <div className="col-lg-7 animated fadeInRight">
              <div className="text-sm-center text-md-end">
                <h4 className="text-white text-uppercase fw-bold mb-4">
                 คณะศิลปศาสตร์และวิทยาการจัดการ
                </h4>
                <h1 className="display-1 text-white mb-4">
                  ภาควิชาสังคมศาสตร์
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Carousel End */}
  {/* Feature Start */}
  <div className="container-fluid feature bg-light py-5">
    <div className="container py-5">
      <div
        className="text-center mx-auto pb-5 wow fadeInUp"
        data-wow-delay="0.2s"
        style={{ maxWidth: 800 }}
      >
        <h4 className="text-primary">เป้าหมาย</h4>
        <h1 className="display-4 mb-4">
          ภาควิชาสังคมศาสตร์วิทยาเขตเฉลิมพระเกียรติ จังหวัดสกลนคร
        </h1>
        <p className="mb-0">
          ภาควิชาสังคมศาสตร์แบ่งออกเป็น 2 หลักสูตรหลักคือ หลักสูตรนิติศาสตร์ หลักสูตรรัฐประศาสนศาสตร์ หลักสูตรพลศึกษา
        </p>
      </div>
      <div className="row g-4">
        <div
          className="col-md-6 col-lg-6 col-xl-4 wow fadeInUp"
          data-wow-delay="0.2s"
        >
          <div className="feature-item p-4 pt-0">
            <div className="feature-icon p-4 mb-4">
              <i className="far fa-handshake fa-3x" />
            </div>
            <h4 className="mb-4">หลักสูตรนิติศาสตร์</h4>
            <p className="mb-4">
              ภาควิชานิติศาสตร์มีความเข้มแข็งทางวิชาการโดยใช้ศักยภาพที่
หลากหลาย เน้นความเป็นเลิศทางวิชาการ
            </p>
            <a className="btn btn-primary rounded-pill py-2 px-4" href="#">
              Learn More
            </a>
          </div>
        </div>
        <div
          className="col-md-6 col-lg-6 col-xl-3 wow fadeInUp"
          data-wow-delay="0.4s"
        >
          <div className="feature-item p-4 pt-0">
            <div className="feature-icon p-4 mb-4">
              <i className="fa fa-dollar-sign fa-3x" />
            </div>
            <h4 className="mb-4">หลักสูตรรัฐประศาสนศาสตร์</h4>
            <p className="mb-4">
              สร้างความเป็นเลิศทางวิชาการและงานวิจัย ให้เป็นที่ยอมรับในระดับชาติ เพื่อเป็นองค์ความรู้รับใช้สังคม
            </p>
            <a className="btn btn-primary rounded-pill py-2 px-4" href="#">
              Learn More
            </a>
          </div>
        </div>
        <div
          className="col-md-6 col-lg-6 col-xl-4 wow fadeInUp"
          data-wow-delay="0.6s"
        >
          <div className="feature-item p-4 pt-0">
            <div className="feature-icon p-4 mb-4">
              <i className="fa fa-bullseye fa-3x" />
            </div>
            <h4 className="mb-4">หลักสูตรพลศึกษา</h4>
            <p className="mb-4">
              เน้นการผลิตดุษฎีบัณฑิตที่สามารถ สร้างและพัฒนาองค์ความรู้ระดับสูงในศาสตร์แห่งพลศึกษา กีฬา การออกกำลังกาย และสุขภาพ บนพื้นฐานการวิจัย เพื่อส่งเสริมสมรรถภาพและคุณภาพชีวิตของบุคคลทุกช่วงวัย พร้อมทั้งมีทักษะวิชาชีพ คุณธรรม จริยธรรม และจิตสำนึกเพื่อส่วนรวม.
            </p>
            <a className="btn btn-primary rounded-pill py-2 px-4" href="#">
              Learn More
            </a>
          </div>
        </div>
        <div
          className="col-md-6 col-lg-6 col-xl-3 wow fadeInUp"
          data-wow-delay="0.8s"
        >
          
        </div>
      </div>
    </div>
  </div>
  {/* Feature End */}
  

  
  
    </div>
  )
}
