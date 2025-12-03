import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function PortfolioDetails() {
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
                        <h1 className="page-title">Portfolio Details</h1>
                        <div className="ltn__breadcrumb-list">
                            <ul>
                                <li><Link to="/"><span className="ltn__secondary-color"><i className="fas fa-home"></i></span> Home</Link></li>
                                <li>Portfolio Details</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* BREADCRUMB AREA END */}

    {/* PAGE DETAILS AREA START (portfolio-details) */}
    <div className="ltn__page-details-area ltn__portfolio-details-area mb-105">
        <div className="container">
            <div className="row">
                <div className="col-lg-8">
                    <div className="ltn__page-details-inner ltn__portfolio-details-inner">
                        <div className="ltn__blog-img">
                            <img src="/img/service/22.jpg" alt="Image" />
                        </div>
                        <p> <span className="ltn__first-letter">L</span>orem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incidi dunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exerc itation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione. </p>
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="ltn__testimonial-item ltn__testimonial-item-3">
                                    <div className="ltn__testimonial-img">
                                        <img src="/img/blog/7.jpg" alt="Image" />
                                    </div>
                                    <div className="ltn__testimoni-info">
                                        <p>Lorem ipsum dolor sit amet, conse
                                            ctetur adipisicing elit, sed do eius
                                            mod tempor incididunt ut labore
                                            et dolore magna aliqua. </p>
                                        <div className="ltn__testimoni-info-inner">
                                            <div className="ltn__testimoni-img">
                                                <img src="/img/testimonial/1.jpg" alt="Image" />
                                            </div>
                                            <div className="ltn__testimoni-name-designation">
                                                <h4>Jacob William</h4>
                                                <h6>Founder, Browni Co.</h6>
                                            </div>
                                        </div>
                                        <div className="ltn__testimoni-bg-icon">
                                            <i className="far fa-comments"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="ltn__testimonial-item ltn__testimonial-item-3">
                                    <div className="ltn__testimonial-img">
                                        <img src="/img/blog/8.jpg" alt="Image" />
                                    </div>
                                    <div className="ltn__testimoni-info">
                                        <p>Lorem ipsum dolor sit amet, conse
                                            ctetur adipisicing elit, sed do eius
                                            mod tempor incididunt ut labore
                                            et dolore magna aliqua. </p>
                                        <div className="ltn__testimoni-info-inner">
                                            <div className="ltn__testimoni-img">
                                                <img src="/img/testimonial/1.jpg" alt="Image" />
                                            </div>
                                            <div className="ltn__testimoni-name-designation">
                                                <h4>Jacob William</h4>
                                                <h6>Founder, Browni Co.</h6>
                                            </div>
                                        </div>
                                        <div className="ltn__testimoni-bg-icon">
                                            <i className="far fa-comments"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione. </p>
                        <div className="row">
                            <div className="col-lg-6">
                                <img src="/img/service/33.jpg" alt="Image" />
                                <label>Image Caption</label>
                            </div>
                            <div className="col-lg-6">
                                <img src="/img/service/34.jpg" alt="Image" />
                            </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione. </p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>
                        <div className="ltn__service-list-menu text-uppercase mt-50 d-none">
                            <ul>
                                <li><i className="fas fa-car"></i> Front Brakes Repair <span className="service-price">$225.95 <span>Plus Parts</span></span> </li>
                                <li><i className="fas fa-life-ring"></i> Rear Brakes Repair <span className="service-price">$225.95 <span>Plus Parts</span></span> </li>
                                <li><i className="fas fa-cog"></i> Axle <span className="service-price">$225.95 <span>Plus Parts</span></span> </li>
                                <li><i className="fas fa-car"></i> Starters / Alternators <span className="service-price">$225.95 <span>Plus Parts</span></span> </li>
                            </ul>
                        </div>

                    </div>
                </div>
                <div className="col-lg-4">
                    <aside className="sidebar-area ltn__right-sidebar">
                        {/* Menu Widget */}
                        <div className="widget-2 ltn__menu-widget ltn__menu-widget-2 text-uppercase">
                            <ul>
                                <li><Link to="#">Medical Accessories <span><i className="fas fa-arrow-right"></i></span></Link></li>
                                <li className="active"><Link to="#">Covid - 19 Treatment Center <span><i className="fas fa-arrow-right"></i></span></Link></li>
                                <li><Link to="#">24/7 Hours Emergency Care <span><i className="fas fa-arrow-right"></i></span></Link></li>
                                <li><Link to="#">Online Free Consultations <span><i className="fas fa-arrow-right"></i></span></Link></li>
                                <li><Link to="#">Qualified Products <span><i className="fas fa-arrow-right"></i></span></Link></li>
                                <li><Link to="#">Self Protection Kit <span><i className="fas fa-arrow-right"></i></span></Link></li>
                            </ul>
                        </div>
                        {/* Newsletter Widget */}
                        <div className="widget ltn__search-widget ltn__newsletter-widget">                            
                            <h6 className="ltn__widget-sub-title">// subscribe</h6>
                            <h4 className="ltn__widget-title">Get Newsletter</h4>
                            <form action="#">
                                <input type="text" name="search" placeholder="Search" />
                                <button type="submit"><i className="fas fa-search"></i></button>
                            </form>
                            <div className="ltn__newsletter-bg-icon">
                                <i className="fas fa-envelope-open-text"></i>
                            </div>
                        </div>
                        {/* Banner Widget */}
                        <div className="widget ltn__banner-widget">
                            <Link to="/shop"><img src="/img/banner/banner-2.jpg" alt="Banner Image" /></Link>
                        </div>

                    </aside>
                </div>
            </div>
        </div>
    </div>
    {/* PAGE DETAILS AREA END */}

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
    

</div>
{/* Body main wrapper end */}


    {/* All JS Plugins */}
    
    {/* Main JS */}
    
  

        </>
    );
}
