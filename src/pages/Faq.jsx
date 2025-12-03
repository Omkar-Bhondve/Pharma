import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Faq() {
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
                        <h1 className="page-title">Frequently asked questions</h1>
                        <div className="ltn__breadcrumb-list">
                            <ul>
                                <li><Link to="/"><span className="ltn__secondary-color"><i className="fas fa-home"></i></span> Home</Link></li>
                                <li>FAQ</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* BREADCRUMB AREA END */}

    {/* FAQ AREA START (faq-2) (ID > accordion_2) */}
    <div className="ltn__faq-area mb-100">
        <div className="container">
            <div className="row">
                <div className="col-lg-8">
                    <div className="ltn__faq-inner ltn__faq-inner-2">
                        <div id="accordion_2">
                            {/* card */}
                            <div className="card">
                                <h6 className="collapsed ltn__card-title" data-bs-toggle="collapse" data-bs-target="#faq-item-2-1" aria-expanded="false">
                                    How to buy a product?
                                </h6>
                                <div id="faq-item-2-1" className="collapse" data-bs-parent="#accordion_2">
                                    <div className="card-body">
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eleifend donec pretium vulputate sapien nec sagittis. Proin libero nunc consequat interdum. Condimentum lacinia quis vel eros donec ac. Mauris sit amet massa vitae tortor. Quisque id diam vel quam elementum pulvinar. Gravida in fermentum et sollicitudin ac orci phasellus. Facilisis gravida neque convallis a cras semper. Non arcu risus quis varius quam quisque id.</p>
                                    </div>
                                </div>
                            </div>
                            {/* card */}
                            <div className="card">
                                <h6 className="ltn__card-title" data-bs-toggle="collapse" data-bs-target="#faq-item-2-2" aria-expanded="true"> 
                                    How can i make refund from your website?
                                </h6>
                                <div id="faq-item-2-2" className="collapse show" data-bs-parent="#accordion_2">
                                    <div className="card-body">
                                        <div className="ltn__video-img alignleft">
                                            <img src="/img/bg/17.jpg" alt="video popup bg image" />
                                            <a className="ltn__video-icon-2 ltn__video-icon-2-small ltn__video-icon-2-border----" href="https://www.youtube.com/embed/LjCzPp-MK48?autoPlay=1&amp;showinfo=0"  data-rel="lightcase:myCollection">
                                                <i className="fa fa-play"></i>
                                            </a>
                                        </div>
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eleifend donec pretium vulputate sapien nec sagittis. Proin libero nunc consequat interdum. Condimentum lacinia quis vel eros donec ac. Mauris sit amet massa vitae tortor. Quisque id diam vel quam elementum pulvinar. Gravida in fermentum et sollicitudin ac orci phasellus. Facilisis gravida neque convallis a cras semper. Non arcu risus quis varius quam quisque id.</p>
                                    </div>
                                </div>
                            </div>                          
                            {/* card */}
                            <div className="card">
                                <h6 className="collapsed ltn__card-title" data-bs-toggle="collapse" data-bs-target="#faq-item-2-3" aria-expanded="false">
                                    I am a new user. How should I start?
                                </h6>
                                <div id="faq-item-2-3" className="collapse" data-bs-parent="#accordion_2">
                                    <div className="card-body">
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eleifend donec pretium vulputate sapien nec sagittis. Proin libero nunc consequat interdum. Condimentum lacinia quis vel eros donec ac. Mauris sit amet massa vitae tortor. Quisque id diam vel quam elementum pulvinar. Gravida in fermentum et sollicitudin ac orci phasellus. Facilisis gravida neque convallis a cras semper. Non arcu risus quis varius quam quisque id.</p>
                                    </div>
                                </div>
                            </div>
                            {/* card */}
                            <div className="card">
                                <h6 className="collapsed ltn__card-title" data-bs-toggle="collapse" data-bs-target="#faq-item-2-4" aria-expanded="false">
                                    Returns and refunds
                                </h6>
                                <div id="faq-item-2-4" className="collapse" data-bs-parent="#accordion_2">
                                    <div className="card-body">
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eleifend donec pretium vulputate sapien nec sagittis. Proin libero nunc consequat interdum. Condimentum lacinia quis vel eros donec ac. Mauris sit amet massa vitae tortor. Quisque id diam vel quam elementum pulvinar. Gravida in fermentum et sollicitudin ac orci phasellus. Facilisis gravida neque convallis a cras semper. Non arcu risus quis varius quam quisque id.</p>
                                    </div>
                                </div>
                            </div>
                            {/* card */}
                            <div className="card">
                                <h6 className="collapsed ltn__card-title" data-bs-toggle="collapse" data-bs-target="#faq-item-2-5" aria-expanded="false">
                                    Are my details secured?
                                </h6>
                                <div id="faq-item-2-5" className="collapse" data-bs-parent="#accordion_2">
                                    <div className="card-body">
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eleifend donec pretium vulputate sapien nec sagittis. Proin libero nunc consequat interdum. Condimentum lacinia quis vel eros donec ac. Mauris sit amet massa vitae tortor. Quisque id diam vel quam elementum pulvinar. Gravida in fermentum et sollicitudin ac orci phasellus. Facilisis gravida neque convallis a cras semper. Non arcu risus quis varius quam quisque id.</p>
                                    </div>
                                </div>
                            </div>
                            {/* card */}
                            <div className="card">
                                <h6 className="collapsed ltn__card-title" data-bs-toggle="collapse" data-bs-target="#faq-item-2-6" aria-expanded="false">
                                    Sale code is not working
                                </h6>
                                <div id="faq-item-2-6" className="collapse" data-bs-parent="#accordion_2">
                                    <div className="card-body">
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eleifend donec pretium vulputate sapien nec sagittis. Proin libero nunc consequat interdum. Condimentum lacinia quis vel eros donec ac. Mauris sit amet massa vitae tortor. Quisque id diam vel quam elementum pulvinar. Gravida in fermentum et sollicitudin ac orci phasellus. Facilisis gravida neque convallis a cras semper. Non arcu risus quis varius quam quisque id.</p>
                                    </div>
                                </div>
                            </div>
                            {/* card */}
                            <div className="card">
                                <h6 className="collapsed ltn__card-title" data-bs-toggle="collapse" data-bs-target="#faq-item-2-7" aria-expanded="false">
                                    How do I make payment by my credit card
                                </h6>
                                <div id="faq-item-2-7" className="collapse" data-bs-parent="#accordion_2">
                                    <div className="card-body">
                                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eleifend donec pretium vulputate sapien nec sagittis. Proin libero nunc consequat interdum. Condimentum lacinia quis vel eros donec ac. Mauris sit amet massa vitae tortor. Quisque id diam vel quam elementum pulvinar. Gravida in fermentum et sollicitudin ac orci phasellus. Facilisis gravida neque convallis a cras semper. Non arcu risus quis varius quam quisque id.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="need-support text-center mt-100">
                            <h2>Still need help? Reach out to support 24/7:</h2>
                            <div className="btn-wrapper mb-30">
                                <Link to="/contact" className="theme-btn-1 btn">Contact Us</Link>
                            </div>
                            <h3><i className="fas fa-phone"></i> +0123-456-789</h3>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <aside className="sidebar-area ltn__right-sidebar">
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
                            <Link to="/shop"><img src="/img/banner/banner-3.jpg" alt="Banner Image" /></Link>
                        </div>

                    </aside>
                </div>
            </div>
        </div>
    </div>
    {/* FAQ AREA START */}

    {/* COUNTER UP AREA START */}
    <div className="ltn__counterup-area section-bg-1 bg-image bg-overlay-theme-black-80--- pt-115 pb-70" data-bs-bg="img/bg/30.jpg">
        <div className="container">
            <div className="row">
                <div className="col-md-3 col-sm-6 align-self-center">
                    <div className="ltn__counterup-item text-center">
                        <div className="counter-icon"> 
                            {/* <img src="/img/icons/icon-img/2.png" alt="#" />  */}
                            <i className="flaticon-add-user-1"></i>
                        </div>
                        <h1><span className="counter">733</span><span className="counterUp-icon">+</span> </h1>
                        <h6>Active Clients</h6>
                    </div>
                </div>
                <div className="col-md-3 col-sm-6 align-self-center">
                    <div className="ltn__counterup-item text-center">
                        <div className="counter-icon"> 
                            {/* <img src="/img/icons/icon-img/3.png" alt="#" />  */}
                            <i className="flaticon-dining-table-with-chairs"></i>
                        </div>
                        <h1><span className="counter">33</span><span className="counterUp-letter">K</span><span className="counterUp-icon">+</span> </h1>
                        <h6>Cup Of Coffee</h6>
                    </div>
                </div>
                <div className="col-md-3 col-sm-6 align-self-center">
                    <div className="ltn__counterup-item text-center">
                        <div className="counter-icon"> 
                            {/* <img src="/img/icons/icon-img/3.png" alt="#" />  */}
                            <i className="flaticon-package"></i>
                        </div>
                        <h1><span className="counter">100</span><span className="counterUp-icon">+</span> </h1>
                        <h6>Get Rewards</h6>
                    </div>
                </div>
                <div className="col-md-3 col-sm-6 align-self-center">
                    <div className="ltn__counterup-item text-center">
                        <div className="counter-icon"> 
                            {/* <img src="/img/icons/icon-img/3.png" alt="#" />  */}
                            <i className="flaticon-maps-and-location"></i>
                        </div>
                        <h1><span className="counter">21</span><span className="counterUp-icon">+</span> </h1>
                        <h6>Country Cover</h6>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* COUNTER UP AREA END */}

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
    

</div>
{/* Body main wrapper end */}


    {/* All JS Plugins */}
    
    {/* Main JS */}
    
  

        </>
    );
}
