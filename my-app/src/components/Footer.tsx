import React from 'react'

export default function Footer() {
  return (
    <div>
      {/* Footer Start */}
  <div className="container-fluid footer py-5 wow fadeIn" data-wow-delay="0.2s">
    <div className="container py-5">
      <div className="row g-5">
        <div className="col-xl-9">
          <div className="mb-5">
            <div className="row g-4">
              <div className="col-md-6 col-lg-6 col-xl-5">
                <div className="footer-item">
                  <a href="index.html" className="p-0">
                    <h3 className="text-white">
                      <i className="fab fa-slack me-3" /> 
                    </h3>
                    {/* <img src="img/logo.png" alt="Logo"> */}
                  </a>
                  <p className="text-white mb-4">
                    คณะศิลปศาสตร์และวิทยาการจัดการ มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตเฉลิมพระเกียรติ จังหวัดสกลนคร 59/6 หมู่ 1 ถนนวปรอ.366 ตำบลเชียงเครือ อำเภอเมือง จังหวัดสกลนคร 47000
                  </p>
                  <div className="footer-btn d-flex">
                    <a
                      className="btn btn-md-square rounded-circle me-3"
                      href="#"
                    >
                      <i className="fab fa-facebook-f" />
                    </a>
                    <a
                      className="btn btn-md-square rounded-circle me-3"
                      href="#"
                    >
                      <i className="fab fa-twitter" />
                    </a>
                    <a
                      className="btn btn-md-square rounded-circle me-3"
                      href="#"
                    >
                      <i className="fab fa-instagram" />
                    </a>
                    <a
                      className="btn btn-md-square rounded-circle me-0"
                      href="#"
                    >
                      <i className="fab fa-linkedin-in" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-lg-6 col-xl-13">
                <div className="footer-item">
                  <h4 className="text-white mb-4">โครงสร้างภาควิชา</h4>
                  <a href="#">
                    <i className="fas fa-angle-right me-2" /> โครงสร้างภาควิชาสังคมศาสตร์
                  </a>
                  <a href="#">
                    <i className="fas fa-angle-right me-2" /> โครงสร้างภาควิชานิติศาสตร์ </a>
                  <a href="#">
                    <i className="fas fa-angle-right me-2" /> โครงสร้างภาควิชารัฐประศาสนศาสตร์
                  </a>
                  <a href="#">
                    <i className="fas fa-angle-right me-2" /> โครงสร้างภาควิชาพลศึกษา
                  </a>
                 
                </div>
              </div>
              
            </div>
          </div>
          <div
            className="pt-5"
            style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}
          >
            <div className="row g-0">
              <div className="col-12">
                <div className="row g-4">
                  <div className="col-lg-6 col-xl-4">
                    <div className="d-flex">
                      <div className="btn-xl-square bg-primary text-white rounded p-4 me-4">
                        <i className="fas fa-map-marker-alt fa-2x" />
                      </div>
                      <div>
                        <h4 className="text-white">ที่อยู่</h4>
                        <p className="mb-0">59/6 หมู่ 1 ถนนวปรอ.366 ตำบลเชียงเครือ อำเภอเมือง จังหวัดสกลนคร</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-xl-4">
                    <div className="d-flex">
                      <div className="btn-xl-square bg-primary text-white rounded p-4 me-4">
                        <i className="fas fa-envelope fa-2x" />
                      </div>
                      <div>
                        <h4 className="text-white">Mail</h4>
                        <p className="mb-0">info@example.com</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-xl-4">
                    <div className="d-flex">
                      <div className="btn-xl-square bg-primary text-white rounded p-4 me-4">
                        <i className="fa fa-phone-alt fa-2x" />
                      </div>
                      <div>
                        <h4 className="text-white">เบอร์ติดต่อ</h4>
                        <p className="mb-0">061-0287788</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-3">
          <div className="footer-item">
            <h4 className="text-white mb-4">ติดต่อทางmail</h4>
            <p className="text-white mb-3">
             
            </p>
            <div className="position-relative rounded-pill mb-4">
              <input
                className="form-control rounded-pill w-100 py-3 ps-4 pe-5"
                type="text"
                placeholder="Enter your email"
              />
              <button
                type="button"
                className="btn btn-primary rounded-pill position-absolute top-0 end-0 py-2 mt-2 me-2"
              >
                ส่ง
              </button>
            </div>
            <div className="d-flex flex-shrink-0">
              <div className="footer-btn">
                <a
                  href="#"
                  className="btn btn-lg-square rounded-circle position-relative wow tada"
                  data-wow-delay=".9s"
                >
                  <i className="fa fa-phone-alt fa-2x" />
                  <div
                    className="position-absolute"
                    style={{ top: 2, right: 12 }}
                  >
                    <span>
                      <i className="fa fa-comment-dots text-secondary" />
                    </span>
                  </div>
                </a>
              </div>
              <div className="d-flex flex-column ms-3 flex-shrink-0">
                <span>หน่วยงนสารสนเทศ</span>
                <a href="tel:+ 0123 456 7890">
                  <span className="text-white">042-725042</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Footer End */}
  {/* Copyright Start */}
  <div className="container-fluid copyright py-4">
    <div className="container">
      <div className="row g-4 align-items-center">
        <div className="col-md-6 text-center text-md-end mb-md-0">
          <span className="text-body">
            <a href="#" className="border-bottom text-white">
              <i className="fas fa-copyright text-light me-2" />
              Your Site Name
            </a>
            , All right reserved.
          </span>
        </div>
        <div className="col-md-6 text-center text-md-start text-body">
          {/*/*** This template is free as long as you keep the below author’s credit link/attribution link/backlink. *** /*/}
          {/*/*** If you'd like to use the template without the below author’s credit link/attribution link/backlink, *** /*/}
          {/*/*** you can purchase the Credit Removal License from "https://htmlcodex.com/credit-removal". *** /*/}
          Designed By{" "}
          <a className="border-bottom text-white" href="https://htmlcodex.com">
            HTML Codex
          </a>{" "}
          Distributed By{" "}
          <a className="border-bottom text-white" href="https://themewagon.com">
            ThemeWagon
          </a>
        </div>
      </div>
    </div>
  </div>
  {/* Copyright End */}
  {/* Back to Top */}
  <a
    href="#"
    className="btn btn-primary btn-lg-square rounded-circle back-to-top"
  >
    <i className="fa fa-arrow-up" />
  </a>
    </div>
  )
}
