import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function BlogGrid() {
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
                        <h1 className="page-title">Blog Grid</h1>
                        <div className="ltn__breadcrumb-list">
                            <ul>
                                <li><Link to="/"><span className="ltn__secondary-color"><i className="fas fa-home"></i></span> Home</Link></li>
                                <li>Blog Grid</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* BREADCRUMB AREA END */}

    {/* BLOG AREA START */}
    <div className="ltn__blog-area ltn__blog-item-3-normal mb-100">
        <div className="container">
            <div className="row">
                {/* Blog Item */}
                <div className="col-lg-4 col-sm-6 col-12">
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
                                        <Link to="#"><i className="fas fa-tags"></i>Services</Link>
                                    </li>
                                </ul>
                            </div>
                            <h3 className="ltn__blog-title"><Link to="/blog-details">Common Engine Oil Problems and Solutions</Link></h3>
                            <div className="ltn__blog-meta-btn">
                                <div className="ltn__blog-meta">
                                    <ul>
                                        <li className="ltn__blog-date"><i className="far fa-calendar-alt"></i>June 24, 2020</li>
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
                <div className="col-lg-4 col-sm-6 col-12">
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
                                        <Link to="#"><i className="fas fa-tags"></i>Services</Link>
                                    </li>
                                </ul>
                            </div>
                            <h3 className="ltn__blog-title"><Link to="/blog-details">How and when to replace brake rotors</Link></h3>
                            <div className="ltn__blog-meta-btn">
                                <div className="ltn__blog-meta">
                                    <ul>
                                        <li className="ltn__blog-date"><i className="far fa-calendar-alt"></i>July 23, 2020</li>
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
                <div className="col-lg-4 col-sm-6 col-12">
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
                                        <Link to="#"><i className="fas fa-tags"></i>Services</Link>
                                    </li>
                                </ul>
                            </div>
                            <h3 className="ltn__blog-title"><Link to="/blog-details">Electric Car Maintenance, Servicing & Repairs</Link></h3>
                            <div className="ltn__blog-meta-btn">
                                <div className="ltn__blog-meta">
                                    <ul>
                                        <li className="ltn__blog-date"><i className="far fa-calendar-alt"></i>August 22, 2020</li>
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
                <div className="col-lg-4 col-sm-6 col-12">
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
                                        <Link to="#"><i className="fas fa-tags"></i>Services</Link>
                                    </li>
                                </ul>
                            </div>
                            <h3 className="ltn__blog-title"><Link to="/blog-details">How to Prepare for your First Track Day!</Link></h3>
                            <div className="ltn__blog-meta-btn">
                                <div className="ltn__blog-meta">
                                    <ul>
                                        <li className="ltn__blog-date"><i className="far fa-calendar-alt"></i>June 24, 2020</li>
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
                <div className="col-lg-4 col-sm-6 col-12">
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
                                        <Link to="#"><i className="fas fa-tags"></i>Services</Link>
                                    </li>
                                </ul>
                            </div>
                            <h3 className="ltn__blog-title"><Link to="/blog-details">How to: Make Your Tires Last Longer</Link></h3>
                            <div className="ltn__blog-meta-btn">
                                <div className="ltn__blog-meta">
                                    <ul>
                                        <li className="ltn__blog-date"><i className="far fa-calendar-alt"></i>June 24, 2020</li>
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
                <div className="col-lg-4 col-sm-6 col-12">
                    <div className="ltn__blog-item ltn__blog-item-3">
                        <div className="ltn__blog-img">
                            <Link to="/blog-details"><img src="/img/blog/6.jpg" alt="#" /></Link>
                        </div>
                        <div className="ltn__blog-brief">
                            <div className="ltn__blog-meta">
                                <ul>
                                    <li className="ltn__blog-author">
                                        <Link to="#"><i className="far fa-user"></i>by: Admin</Link>
                                    </li>
                                    <li className="ltn__blog-tags">
                                        <Link to="#"><i className="fas fa-tags"></i>Services</Link>
                                    </li>
                                </ul>
                            </div>
                            <h3 className="ltn__blog-title"><Link to="/blog-details">Common Engine Oil Problems and Solutions</Link></h3>
                            <div className="ltn__blog-meta-btn">
                                <div className="ltn__blog-meta">
                                    <ul>
                                        <li className="ltn__blog-date"><i className="far fa-calendar-alt"></i>June 24, 2020</li>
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
                <div className="col-lg-4 col-sm-6 col-12">
                    <div className="ltn__blog-item ltn__blog-item-3">
                        <div className="ltn__blog-img">
                            <Link to="/blog-details"><img src="/img/blog/7.jpg" alt="#" /></Link>
                        </div>
                        <div className="ltn__blog-brief">
                            <div className="ltn__blog-meta">
                                <ul>
                                    <li className="ltn__blog-author">
                                        <Link to="#"><i className="far fa-user"></i>by: Admin</Link>
                                    </li>
                                    <li className="ltn__blog-tags">
                                        <Link to="#"><i className="fas fa-tags"></i>Services</Link>
                                    </li>
                                </ul>
                            </div>
                            <h3 className="ltn__blog-title"><Link to="/blog-details">How and when to replace brake rotors</Link></h3>
                            <div className="ltn__blog-meta-btn">
                                <div className="ltn__blog-meta">
                                    <ul>
                                        <li className="ltn__blog-date"><i className="far fa-calendar-alt"></i>July 23, 2020</li>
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
                <div className="col-lg-4 col-sm-6 col-12">
                    <div className="ltn__blog-item ltn__blog-item-3">
                        <div className="ltn__blog-img">
                            <Link to="/blog-details"><img src="/img/blog/8.jpg" alt="#" /></Link>
                        </div>
                        <div className="ltn__blog-brief">
                            <div className="ltn__blog-meta">
                                <ul>
                                    <li className="ltn__blog-author">
                                        <Link to="#"><i className="far fa-user"></i>by: Admin</Link>
                                    </li>
                                    <li className="ltn__blog-tags">
                                        <Link to="#"><i className="fas fa-tags"></i>Services</Link>
                                    </li>
                                </ul>
                            </div>
                            <h3 className="ltn__blog-title"><Link to="/blog-details">Electric Car Maintenance, Servicing & Repairs</Link></h3>
                            <div className="ltn__blog-meta-btn">
                                <div className="ltn__blog-meta">
                                    <ul>
                                        <li className="ltn__blog-date"><i className="far fa-calendar-alt"></i>August 22, 2020</li>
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
                <div className="col-lg-4 col-sm-6 col-12">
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
                                        <Link to="#"><i className="fas fa-tags"></i>Services</Link>
                                    </li>
                                </ul>
                            </div>
                            <h3 className="ltn__blog-title"><Link to="/blog-details">How to: Make Your Tires Last Longer</Link></h3>
                            <div className="ltn__blog-meta-btn">
                                <div className="ltn__blog-meta">
                                    <ul>
                                        <li className="ltn__blog-date"><i className="far fa-calendar-alt"></i>June 24, 2020</li>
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
            <div className="row">
                <div className="col-lg-12">
                    <div className="ltn__pagination-area text-center">
                        <div className="ltn__pagination">
                            <ul>
                                <li><Link to="#"><i className="fas fa-angle-double-left"></i></Link></li>
                                <li><Link to="#">1</Link></li>
                                <li className="active"><Link to="#">2</Link></li>
                                <li><Link to="#">3</Link></li>
                                <li><Link to="#">...</Link></li>
                                <li><Link to="#">10</Link></li>
                                <li><Link to="#"><i className="fas fa-angle-double-right"></i></Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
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
    

</div>
{/* Body main wrapper end */}


    {/* All JS Plugins */}
    
    {/* Main JS */}
    
  

        </>
    );
}
