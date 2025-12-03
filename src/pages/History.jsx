import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function History() {
    useEffect(() => {
        const event = new Event('page-loaded');
        window.dispatchEvent(event);
    }, []);

    return (
        <>

    {/*[if lte IE 9]>
        <p className="browserupgrade">You are using an <strong>outdated</strong> browser. Please <a href="https://browsehappy.com/">upgrade your browser</a> to improve your experience and security.</p>
    <![endif]*/}

    {/* Add your site or application content here */}

{/* Body main wrapper start */}
<div className="body-wrapper">

    {/* BREADCRUMB AREA START */}
    <div className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image "  data-bs-bg="img/bg/14.jpg">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="ltn__breadcrumb-inner">
                        <h1 className="page-title">Our History</h1>
                        <div className="ltn__breadcrumb-list">
                            <ul>
                                <li><Link to="/"><span className="ltn__secondary-color"><i className="fas fa-home"></i></span> Home</Link></li>
                                <li>History</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* BREADCRUMB AREA END */}

    {/* OUR HISTORY AREA START */}
    <div className="ltn__our-history-area pb-100">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="ltn__our-history-inner">
                        <div className="ltn__tab-menu text-uppercase">
                            <div className="nav">
                                <Link data-bs-toggle="tab" to="#liton_tab_2_1">1900</Link>
                                <Link className="active show" data-bs-toggle="tab" to="#liton_tab_2_2">1940</Link>
                                <Link data-bs-toggle="tab" to="#liton_tab_2_3">2000</Link>
                                <Link data-bs-toggle="tab" to="#liton_tab_2_4">2010</Link>
                                <Link data-bs-toggle="tab" to="#liton_tab_2_5">2021</Link>
                            </div>
                        </div>
                        <div className="tab-content">
                            <div className="tab-pane fade" id="liton_tab_2_1">
                                <div className="ltn__product-tab-content-inner">
                                    <div className="row">
                                        <div className="col-lg-6 align-self-center">
                                            <div className="about-us-img-wrap about-img-left">
                                                <img src="/img/img-slide/12.jpg" alt="Image" />
                                                <div className="ltn__history-icon">
                                                    <i className="fas fa-award"></i>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 align-self-center">
                                            <div className="about-us-info-wrap">
                                                <div className="section-title-area ltn__section-title-2--- text-center---">
                                                    <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color">Our History</h6>
                                                    <h1 className="section-title">We Started Our Journey</h1>
                                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore</p>
                                                </div>
                        
                                                <p>Lorem ipsum dolor sit amet, consectetur adipis icing elit, sed do eius mod tempor incididunt ut labore et dolore magna aliqua. consectetur adipis icing elit, sed do eius mod t</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="tab-pane fade active show" id="liton_tab_2_2">
                                <div className="ltn__product-tab-content-inner">
                                    <div className="row">
                                        <div className="col-lg-6 align-self-center">
                                            <div className="about-us-img-wrap about-img-left">
                                                <img src="/img/img-slide/11.jpg" alt="Image" />
                                                <div className="ltn__history-icon">
                                                    <i className="icon-award"></i>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 align-self-center">
                                            <div className="about-us-info-wrap">
                                                <div className="section-title-area ltn__section-title-2--- text-center---">
                                                    <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color">Get rewards</h6>
                                                    <h1 className="section-title">It Was An Sweet
                                                        Journey Time</h1>
                                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore</p>
                                                </div>

                                                <p>Lorem ipsum dolor sit amet, consectetur adipis icing elit, sed do eius mod tempor incididunt ut labore et dolore magna aliqua. consectetur adipis icing elit, sed do eius mod t</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="tab-pane fade" id="liton_tab_2_3">
                                <div className="ltn__product-tab-content-inner">
                                    <div className="row">
                                        <div className="col-lg-6 align-self-center">
                                            <div className="about-us-img-wrap about-img-left">
                                                <img src="/img/img-slide/13.jpg" alt="Image" />
                                                <div className="ltn__history-icon">
                                                    <i className="fas fa-medal"></i>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 align-self-center">
                                            <div className="about-us-info-wrap">
                                                <div className="section-title-area ltn__section-title-2--- text-center---">
                                                    <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color">Get rewards</h6>
                                                    <h1 className="section-title">It Was An Sweet
                                                        Journey Time</h1>
                                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore</p>
                                                </div>
                        
                                                <p>Lorem ipsum dolor sit amet, consectetur adipis icing elit, sed do eius mod tempor incididunt ut labore et dolore magna aliqua. consectetur adipis icing elit, sed do eius mod t</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="tab-pane fade" id="liton_tab_2_4">
                                <div className="ltn__product-tab-content-inner">
                                    <div className="row">
                                        <div className="col-lg-6 align-self-center">
                                            <div className="about-us-img-wrap about-img-left">
                                                <img src="/img/img-slide/12.jpg" alt="Image" />
                                                <div className="ltn__history-icon">
                                                    <i className="icon-award"></i>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 align-self-center">
                                            <div className="about-us-info-wrap">
                                                <div className="section-title-area ltn__section-title-2--- text-center---">
                                                    <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color">Get rewards</h6>
                                                    <h1 className="section-title">It Was An Sweet
                                                        Journey Time</h1>
                                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore</p>
                                                </div>
                        
                                                <p>Lorem ipsum dolor sit amet, consectetur adipis icing elit, sed do eius mod tempor incididunt ut labore et dolore magna aliqua. consectetur adipis icing elit, sed do eius mod t</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="tab-pane fade" id="liton_tab_2_5">
                                <div className="ltn__product-tab-content-inner">
                                    <div className="row">
                                        <div className="col-lg-6 align-self-center">
                                            <div className="about-us-img-wrap about-img-left">
                                                <img src="/img/img-slide/11.jpg" alt="Image" />
                                                <div className="ltn__history-icon">
                                                    <i className="fas fa-trophy"></i>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 align-self-center">
                                            <div className="about-us-info-wrap">
                                                <div className="section-title-area ltn__section-title-2--- text-center---">
                                                    <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color">Get rewards</h6>
                                                    <h1 className="section-title">It Was An Sweet
                                                        Journey Time</h1>
                                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore</p>
                                                </div>
                        
                                                <p>Lorem ipsum dolor sit amet, consectetur adipis icing elit, sed do eius mod tempor incididunt ut labore et dolore magna aliqua. consectetur adipis icing elit, sed do eius mod t</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* OUR HISTORY AREA END */}

    {/* FEATURE AREA START ( Feature - 6) */}
    <div className="ltn__feature-area section-bg-1 pt-115 pb-90">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="section-title-area ltn__section-title-2 text-center">
                        <h6 className="section-subtitle ltn__secondary-color">//  features  //</h6>
                        <h1 className="section-title">Why Choose Us<span>.</span></h1>
                    </div>
                </div>
            </div>
            <div className="row justify-content-center">
                <div className="col-lg-4 col-sm-6 col-12">
                    <div className="ltn__feature-item ltn__feature-item-7">
                        <div className="ltn__feature-icon-title">
                            <div className="ltn__feature-icon">
                                {/* <span><img src="/img/icons/icon-img/21.png" alt="#" /></span> */}
                                <span><i className="fas fa-hand-holding-medical"></i> </span>
                            </div>
                            <h3><Link to="/service-details">All Kind Brand</Link></h3>
                        </div>
                        <div className="ltn__feature-info">
                            <p>Lorem ipsum dolor sit ame it, consectetur adipisicing elit, sed do eiusmod te mp or incididunt ut labore.</p>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-sm-6 col-12">
                    <div className="ltn__feature-item ltn__feature-item-7">
                        <div className="ltn__feature-icon-title">
                            <div className="ltn__feature-icon">
                                {/* <span><img src="/img/icons/icon-img/22.png" alt="#" /></span> */}
                                <span><i className="fas fa-microscope"></i> </span>
                            </div>
                            <h3><Link to="/service-details">Curated Products</Link></h3>
                        </div>
                        <div className="ltn__feature-info">
                            <p>Lorem ipsum dolor sit ame it, consectetur adipisicing elit, sed do eiusmod te mp or incididunt ut labore.</p>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-sm-6 col-12">
                    <div className="ltn__feature-item ltn__feature-item-7">
                        <div className="ltn__feature-icon-title">
                            <div className="ltn__feature-icon">
                                {/* <span><img src="/img/icons/icon-img/23.png" alt="#" /></span> */}
                                <span><i className="fas fa-stethoscope"></i> </span>
                            </div>
                            <h3><Link to="/service-details">Pesticide Free Goods</Link></h3>
                        </div>
                        <div className="ltn__feature-info">
                            <p>Lorem ipsum dolor sit ame it, consectetur adipisicing elit, sed do eiusmod te mp or incididunt ut labore.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* FEATURE AREA END */}

    {/* CALL TO ACTION START (call-to-action-5) */}
    <div className="call-to-action-area call-to-action-5 bg-image bg-overlay-theme-90 pt-40 pb-25" data-bs-bg="img/bg/13.jpg">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="call-to-action-inner call-to-action-inner-5 text-decoration text-center">
                        <h2 className="white-color">24/7 Availability, Make <Link to="/contact">An Appointment</Link></h2>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* CALL TO ACTION END */}

    {/* BLOG AREA START (blog-3) */}
    <div className="ltn__blog-area pt-120 pb-70">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="section-title-area ltn__section-title-2--- text-center">
                        <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color">News & Blogs</h6>
                        <h1 className="section-title">Leatest News Feeds</h1>
                    </div>
                </div>
            </div>
            <div className="row  ltn__blog-slider-one-active slick-arrow-1 ltn__blog-item-3-normal">
                {/* Blog Item */}
                <div className="col-lg-12">
                    <div className="ltn__blog-item ltn__blog-item-3">
                        <div className="ltn__blog-img">
                            <Link to="/blog-details"><img src="/img/blog/1.jpg" alt="#" /></Link>
                        </div>
                        <div className="ltn__blog-brief">
                            <div className="ltn__blog-meta">
                                <ul>
                                    <li className="ltn__blog-author">
                                        <Link to="#"><i className="far fa-user"></i>by: Admin</Link>
                                    </li>
                                    <li className="ltn__blog-tags">
                                        <Link to="#"><i className="fas fa-tags"></i>Decorate</Link>
                                    </li>
                                </ul>
                            </div>
                            <h3 className="ltn__blog-title"><Link to="/blog-details">10 Brilliant Ways To Decorate Your Home</Link></h3>
                            <div className="ltn__blog-meta-btn">
                                <div className="ltn__blog-meta">
                                    <ul>
                                        <li className="ltn__blog-date"><i className="far fa-calendar-alt"></i>June 24, 2021</li>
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
                            <Link to="/blog-details"><img src="/img/blog/2.jpg" alt="#" /></Link>
                        </div>
                        <div className="ltn__blog-brief">
                            <div className="ltn__blog-meta">
                                <ul>
                                    <li className="ltn__blog-author">
                                        <Link to="#"><i className="far fa-user"></i>by: Admin</Link>
                                    </li>
                                    <li className="ltn__blog-tags">
                                        <Link to="#"><i className="fas fa-tags"></i>Interior</Link>
                                    </li>
                                </ul>
                            </div>
                            <h3 className="ltn__blog-title"><Link to="/blog-details">The Most Inspiring Interior Design Of 2021</Link></h3>
                            <div className="ltn__blog-meta-btn">
                                <div className="ltn__blog-meta">
                                    <ul>
                                        <li className="ltn__blog-date"><i className="far fa-calendar-alt"></i>July 23, 2021</li>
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
                            <Link to="/blog-details"><img src="/img/blog/3.jpg" alt="#" /></Link>
                        </div>
                        <div className="ltn__blog-brief">
                            <div className="ltn__blog-meta">
                                <ul>
                                    <li className="ltn__blog-author">
                                        <Link to="#"><i className="far fa-user"></i>by: Admin</Link>
                                    </li>
                                    <li className="ltn__blog-tags">
                                        <Link to="#"><i className="fas fa-tags"></i>Estate</Link>
                                    </li>
                                </ul>
                            </div>
                            <h3 className="ltn__blog-title"><Link to="/blog-details">Recent Commercial Real Estate Transactions</Link></h3>
                            <div className="ltn__blog-meta-btn">
                                <div className="ltn__blog-meta">
                                    <ul>
                                        <li className="ltn__blog-date"><i className="far fa-calendar-alt"></i>May 22, 2021</li>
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
                            <Link to="/blog-details"><img src="/img/blog/4.jpg" alt="#" /></Link>
                        </div>
                        <div className="ltn__blog-brief">
                            <div className="ltn__blog-meta">
                                <ul>
                                    <li className="ltn__blog-author">
                                        <Link to="#"><i className="far fa-user"></i>by: Admin</Link>
                                    </li>
                                    <li className="ltn__blog-tags">
                                        <Link to="#"><i className="fas fa-tags"></i>Room</Link>
                                    </li>
                                </ul>
                            </div>
                            <h3 className="ltn__blog-title"><Link to="/blog-details">Renovating a Living Room? Experts Share Their Secrets</Link></h3>
                            <div className="ltn__blog-meta-btn">
                                <div className="ltn__blog-meta">
                                    <ul>
                                        <li className="ltn__blog-date"><i className="far fa-calendar-alt"></i>June 24, 2021</li>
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
                            <Link to="/blog-details"><img src="/img/blog/5.jpg" alt="#" /></Link>
                        </div>
                        <div className="ltn__blog-brief">
                            <div className="ltn__blog-meta">
                                <ul>
                                    <li className="ltn__blog-author">
                                        <Link to="#"><i className="far fa-user"></i>by: Admin</Link>
                                    </li>
                                    <li className="ltn__blog-tags">
                                        <Link to="#"><i className="fas fa-tags"></i>Trends</Link>
                                    </li>
                                </ul>
                            </div>
                            <h3 className="ltn__blog-title"><Link to="/blog-details">7 home trends that will shape your house in 2021</Link></h3>
                            <div className="ltn__blog-meta-btn">
                                <div className="ltn__blog-meta">
                                    <ul>
                                        <li className="ltn__blog-date"><i className="far fa-calendar-alt"></i>June 24, 2021</li>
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
    <div className="ltn__call-to-action-area call-to-action-6 before-bg-bottom" data-bs-bg="img/1.jpg--">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="call-to-action-inner call-to-action-inner-6 ltn__secondary-bg position-relative text-center---">
                        <div className="coll-to-info text-color-white">
                            <h1>Buy medical disposable face mask <br /> to protect your loved ones</h1>
                        </div>
                        <div className="btn-wrapper">
                            <Link className="btn btn-effect-3 btn-white" to="/shop">Explore Products <i className="icon-next"></i></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* CALL TO ACTION END */}

    {/* FOOTER AREA START */}
    


{/* Body main wrapper end */}
    </div>


    {/* All JS Plugins */}
    
    {/* Main JS */}
    
  

        </>
    );
}
