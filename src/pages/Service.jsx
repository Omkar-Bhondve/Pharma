import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Service() {
  useEffect(() => {
    const event = new Event("page-loaded");
    window.dispatchEvent(event);
  }, []);

  return (
    <>
      <div className="body-wrapper">
   
        <div className="ltn__about-us-area mt-30 pb-115">
          <div className="container">
            <div className="row">
              <div className="col-lg-5 align-self-center">
                <div className="about-us-img-wrap ltn__img-shape-left  about-img-left">
                  <img src="/img/service/11.jpg" alt="Image" />
                </div>
              </div>
              <div className="col-lg-7 align-self-center">
                <div className="about-us-info-wrap">
                  <div className="section-title-area ltn__section-title-2--- mb-20">
                    <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color">
                      About Us
                    </h6>
                    <h1 className="section-title">
                      Your faithful partners <br /> Medical Goods
                    </h1>
                    <p>
                      Over 39,000 people work for us in more than 70 countries
                      all over the This breadth of global coverage, combined
                      with specialist services
                    </p>
                  </div>
                  <div className="about-us-info-wrap-inner about-us-info-devide---">
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                      Duis aute irure dolor in reprehenderit in voluptate velit
                      esse cillum dolore eu fugiat nulla pariatur.
                    </p>
                  </div>
                  <div className="btn-wrapper animated">
                    <Link
                      to="/about"
                      className="theme-btn-1 btn btn-effect-1 text-uppercase"
                    >
                      About Us
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ABOUT US AREA END */}

        {/* SERVICE AREA START (Service 1) */}
        <div className="ltn__service-area section-bg-1 pt-115 pb-70">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="section-title-area ltn__section-title-2--- text-center">
                  <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color">
                    Our Services
                  </h6>
                  <h1 className="section-title">Our Core Services</h1>
                </div>
              </div>
            </div>
            <div className="row  justify-content-center">
              <div className="col-lg-4 col-sm-6 col-12">
                <div className="ltn__feature-item ltn__feature-item-6 text-center bg-white  box-shadow-1">
                  <div className="ltn__feature-icon">
                    <span>
                      <i className="fas fa-microscope"></i>
                    </span>
                    {/* <img src="/img/icons/icon-img/21.png" alt="#" /> */}
                  </div>
                  <div className="ltn__feature-info">
                    <h3>
                      <Link to="/service-details">Medical Accessories</Link>
                    </h3>
                    <p>
                      over 1 million+ homes for sale available on the website,
                      we can match you with a house you will want to call home.
                    </p>
                    {/* <Link className="ltn__service-btn" to="/service-details">Find A Home <i className="flaticon-right-arrow"></i></Link> */}
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-sm-6 col-12">
                <div className="ltn__feature-item ltn__feature-item-6 text-center bg-white  box-shadow-1">
                  <div className="ltn__feature-icon">
                    <span>
                      <i className="flaticon-stethoscope"></i>
                    </span>
                    {/* <img src="/img/icons/icon-img/21.png" alt="#" /> */}
                  </div>
                  <div className="ltn__feature-info">
                    <h3>
                      <Link to="/service-details">
                        Covid - 19 Treatment Center
                      </Link>
                    </h3>
                    <p>
                      over 1 million+ homes for sale available on the website,
                      we can match you with a house you will want to call home.
                    </p>
                    {/* <Link className="ltn__service-btn" to="/service-details">Find A Home <i className="flaticon-right-arrow"></i></Link> */}
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-sm-6 col-12">
                <div className="ltn__feature-item ltn__feature-item-6 text-center bg-white  box-shadow-1">
                  <div className="ltn__feature-icon">
                    <span>
                      <i className="flaticon-hospital"></i>
                    </span>
                    {/* <img src="/img/icons/icon-img/21.png" alt="#" /> */}
                  </div>
                  <div className="ltn__feature-info">
                    <h3>
                      <Link to="/service-details">
                        24/7 Hours Emergency Care
                      </Link>
                    </h3>
                    <p>
                      over 1 million+ homes for sale available on the website,
                      we can match you with a house you will want to call home.
                    </p>
                    {/* <Link className="ltn__service-btn" to="/service-details">Find A Home <i className="flaticon-right-arrow"></i></Link> */}
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-sm-6 col-12">
                <div className="ltn__feature-item ltn__feature-item-6 text-center bg-white  box-shadow-1">
                  <div className="ltn__feature-icon">
                    <span>
                      <i className="flaticon-operator"></i>
                    </span>
                    {/* <img src="/img/icons/icon-img/21.png" alt="#" /> */}
                  </div>
                  <div className="ltn__feature-info">
                    <h3>
                      <Link to="/service-details">
                        Online Free Consultations
                      </Link>
                    </h3>
                    <p>
                      over 1 million+ homes for sale available on the website,
                      we can match you with a house you will want to call home.
                    </p>
                    {/* <Link className="ltn__service-btn" to="/service-details">Find A Home <i className="flaticon-right-arrow"></i></Link> */}
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-sm-6 col-12">
                <div className="ltn__feature-item ltn__feature-item-6 text-center bg-white  box-shadow-1">
                  <div className="ltn__feature-icon">
                    <span>
                      <i className="flaticon-mortarboard"></i>
                    </span>
                    {/* <img src="/img/icons/icon-img/21.png" alt="#" /> */}
                  </div>
                  <div className="ltn__feature-info">
                    <h3>
                      <Link to="/service-details">Qualified Products</Link>
                    </h3>
                    <p>
                      over 1 million+ homes for sale available on the website,
                      we can match you with a house you will want to call home.
                    </p>
                    {/* <Link className="ltn__service-btn" to="/service-details">Find A Home <i className="flaticon-right-arrow"></i></Link> */}
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-sm-6 col-12">
                <div className="ltn__feature-item ltn__feature-item-6 text-center bg-white  box-shadow-1">
                  <div className="ltn__feature-icon">
                    <span>
                      <i className="flaticon-secure"></i>
                    </span>
                    {/* <img src="/img/icons/icon-img/21.png" alt="#" /> */}
                  </div>
                  <div className="ltn__feature-info">
                    <h3>
                      <Link to="/service-details">Self Protection Kit</Link>
                    </h3>
                    <p>
                      over 1 million+ homes for sale available on the website,
                      we can match you with a house you will want to call home.
                    </p>
                    {/* <Link className="ltn__service-btn" to="/service-details">Find A Home <i className="flaticon-right-arrow"></i></Link> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* SERVICE AREA END */}

        {/* BLOG AREA START (blog-3) */}
        <div className="ltn__blog-area pt-120 pb-70">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="section-title-area ltn__section-title-2--- text-center">
                  <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color">
                    News & Blogs
                  </h6>
                  <h1 className="section-title">Leatest News Feeds</h1>
                </div>
              </div>
            </div>
            <div className="row  ltn__blog-slider-one-active slick-arrow-1 ltn__blog-item-3-normal">
              {/* Blog Item */}
              <div className="col-lg-12">
                <div className="ltn__blog-item ltn__blog-item-3">
                  <div className="ltn__blog-img">
                    <Link to="/blog-details">
                      <img src="/img/blog/1.jpg" alt="#" />
                    </Link>
                  </div>
                  <div className="ltn__blog-brief">
                    <div className="ltn__blog-meta">
                      <ul>
                        <li className="ltn__blog-author">
                          <Link to="#">
                            <i className="far fa-user"></i>by: Admin
                          </Link>
                        </li>
                        <li className="ltn__blog-tags">
                          <Link to="#">
                            <i className="fas fa-tags"></i>Decorate
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <h3 className="ltn__blog-title">
                      <Link to="/blog-details">
                        10 Brilliant Ways To Decorate Your Home
                      </Link>
                    </h3>
                    <div className="ltn__blog-meta-btn">
                      <div className="ltn__blog-meta">
                        <ul>
                          <li className="ltn__blog-date">
                            <i className="far fa-calendar-alt"></i>June 24, 2021
                          </li>
                        </ul>
                      </div>
                      <div className="ltn__blog-btn">
                        <Link to="/blog-details">Read more</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Blog Item */}
              <div className="col-lg-12">
                <div className="ltn__blog-item ltn__blog-item-3">
                  <div className="ltn__blog-img">
                    <Link to="/blog-details">
                      <img src="/img/blog/2.jpg" alt="#" />
                    </Link>
                  </div>
                  <div className="ltn__blog-brief">
                    <div className="ltn__blog-meta">
                      <ul>
                        <li className="ltn__blog-author">
                          <Link to="#">
                            <i className="far fa-user"></i>by: Admin
                          </Link>
                        </li>
                        <li className="ltn__blog-tags">
                          <Link to="#">
                            <i className="fas fa-tags"></i>Interior
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <h3 className="ltn__blog-title">
                      <Link to="/blog-details">
                        The Most Inspiring Interior Design Of 2021
                      </Link>
                    </h3>
                    <div className="ltn__blog-meta-btn">
                      <div className="ltn__blog-meta">
                        <ul>
                          <li className="ltn__blog-date">
                            <i className="far fa-calendar-alt"></i>July 23, 2021
                          </li>
                        </ul>
                      </div>
                      <div className="ltn__blog-btn">
                        <Link to="/blog-details">Read more</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Blog Item */}
              <div className="col-lg-12">
                <div className="ltn__blog-item ltn__blog-item-3">
                  <div className="ltn__blog-img">
                    <Link to="/blog-details">
                      <img src="/img/blog/3.jpg" alt="#" />
                    </Link>
                  </div>
                  <div className="ltn__blog-brief">
                    <div className="ltn__blog-meta">
                      <ul>
                        <li className="ltn__blog-author">
                          <Link to="#">
                            <i className="far fa-user"></i>by: Admin
                          </Link>
                        </li>
                        <li className="ltn__blog-tags">
                          <Link to="#">
                            <i className="fas fa-tags"></i>Estate
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <h3 className="ltn__blog-title">
                      <Link to="/blog-details">
                        Recent Commercial Real Estate Transactions
                      </Link>
                    </h3>
                    <div className="ltn__blog-meta-btn">
                      <div className="ltn__blog-meta">
                        <ul>
                          <li className="ltn__blog-date">
                            <i className="far fa-calendar-alt"></i>May 22, 2021
                          </li>
                        </ul>
                      </div>
                      <div className="ltn__blog-btn">
                        <Link to="/blog-details">Read more</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Blog Item */}
              <div className="col-lg-12">
                <div className="ltn__blog-item ltn__blog-item-3">
                  <div className="ltn__blog-img">
                    <Link to="/blog-details">
                      <img src="/img/blog/4.jpg" alt="#" />
                    </Link>
                  </div>
                  <div className="ltn__blog-brief">
                    <div className="ltn__blog-meta">
                      <ul>
                        <li className="ltn__blog-author">
                          <Link to="#">
                            <i className="far fa-user"></i>by: Admin
                          </Link>
                        </li>
                        <li className="ltn__blog-tags">
                          <Link to="#">
                            <i className="fas fa-tags"></i>Room
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <h3 className="ltn__blog-title">
                      <Link to="/blog-details">
                        Renovating a Living Room? Experts Share Their Secrets
                      </Link>
                    </h3>
                    <div className="ltn__blog-meta-btn">
                      <div className="ltn__blog-meta">
                        <ul>
                          <li className="ltn__blog-date">
                            <i className="far fa-calendar-alt"></i>June 24, 2021
                          </li>
                        </ul>
                      </div>
                      <div className="ltn__blog-btn">
                        <Link to="/blog-details">Read more</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Blog Item */}
              <div className="col-lg-12">
                <div className="ltn__blog-item ltn__blog-item-3">
                  <div className="ltn__blog-img">
                    <Link to="/blog-details">
                      <img src="/img/blog/5.jpg" alt="#" />
                    </Link>
                  </div>
                  <div className="ltn__blog-brief">
                    <div className="ltn__blog-meta">
                      <ul>
                        <li className="ltn__blog-author">
                          <Link to="#">
                            <i className="far fa-user"></i>by: Admin
                          </Link>
                        </li>
                        <li className="ltn__blog-tags">
                          <Link to="#">
                            <i className="fas fa-tags"></i>Trends
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <h3 className="ltn__blog-title">
                      <Link to="/blog-details">
                        7 home trends that will shape your house in 2021
                      </Link>
                    </h3>
                    <div className="ltn__blog-meta-btn">
                      <div className="ltn__blog-meta">
                        <ul>
                          <li className="ltn__blog-date">
                            <i className="far fa-calendar-alt"></i>June 24, 2021
                          </li>
                        </ul>
                      </div>
                      <div className="ltn__blog-btn">
                        <Link to="/blog-details">Read more</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/*  */}
            </div>
          </div>
        </div>
        {/* BLOG AREA END */}

        {/* CALL TO ACTION START (call-to-action-6) */}
        <div
          className="ltn__call-to-action-area call-to-action-6 before-bg-bottom"
          data-bs-bg="img/1.jpg--"
        >
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="call-to-action-inner call-to-action-inner-6 ltn__secondary-bg position-relative text-center---">
                  <div className="coll-to-info text-color-white">
                    <h1>
                      Buy medical disposable face mask <br /> to protect your
                      loved ones
                    </h1>
                  </div>
                  <div className="btn-wrapper">
                    <Link className="btn btn-effect-3 btn-white" to="/shop">
                      Explore Products <i className="icon-next"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* CALL TO ACTION END */}

        {/* FOOTER AREA START */}
      </div>
      {/* Body main wrapper end */}

      {/* All JS Plugins */}

      {/* Main JS */}
    </>
  );
}
