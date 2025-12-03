import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function HomeV2() {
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

    {/* HEADER AREA START (header-3) */}
    <header className="ltn__header-area ltn__header-3 section-bg-6---">   
        {/* ltn__header-top-area start */}
        <div className="ltn__header-top-area border-bottom top-area-color-white---">
            <div className="container">
                <div className="row">
                    <div className="col-md-7">
                        <div className="ltn__top-bar-menu">
                            <ul>
                                <li><a href="mailto:info@webmail.com?Subject=Flower%20greetings%20to%20you"><i className="icon-mail"></i> info@webmail.com</a></li>
                                <li><Link to="/locations"><i className="icon-placeholder"></i> 15/A, Nest Tower, NYC</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-md-5">
                        <div className="top-bar-right text-end">
                            <div className="ltn__top-bar-menu">
                                <ul>
                                    <li>
                                        {/* ltn__language-menu */}
                                        <div className="ltn__drop-menu ltn__currency-menu ltn__language-menu">
                                            <ul>
                                                <li><Link to="#" className="dropdown-toggle"><span className="active-currency">English</span></Link>
                                                    <ul>
                                                        <li><Link to="#">Arabic</Link></li>
                                                        <li><Link to="#">Bengali</Link></li>
                                                        <li><Link to="#">Chinese</Link></li>
                                                        <li><Link to="#">English</Link></li>
                                                        <li><Link to="#">French</Link></li>
                                                        <li><Link to="#">Hindi</Link></li>
                                                    </ul>
                                                </li>
                                            </ul>
                                        </div>
                                    </li>
                                    <li>
                                        {/* ltn__social-media */}
                                        <div className="ltn__social-media">
                                            <ul>
                                                <li><Link to="#" title="Facebook"><i className="fab fa-facebook-f"></i></Link></li>
                                                <li><Link to="#" title="Twitter"><i className="fab fa-twitter"></i></Link></li>
                                                
                                                <li><Link to="#" title="Instagram"><i className="fab fa-instagram"></i></Link></li>
                                                <li><Link to="#" title="Dribbble"><i className="fab fa-dribbble"></i></Link></li>
                                            </ul>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        {/* ltn__header-top-area end */}     
        {/* ltn__header-middle-area start */}
        <div className="ltn__header-middle-area">
            <div className="container">
                <div className="row">
                    <div className="col">
                        <div className="site-logo">
                            <Link to="/"><img src="/img/logo.png" alt="Logo" /></Link>
                        </div>
                    </div>
                    <div className="col header-contact-serarch-column d-none d-xl-block">
                        <div className="header-contact-search">
                            {/* header-feature-item */}
                            <div className="header-feature-item d-none">
                                <div className="header-feature-icon">
                                    <i className="icon-phone"></i>
                                </div>
                                <div className="header-feature-info">
                                    <h6>Phone</h6>
                                    <p><a href="tel:0123456789">+0123-456-789</a></p>
                                </div>
                            </div>
                            {/* header-search-2 */}
                            <div className="header-search-2">
                                <form id="#123" method="get"  action="#">
                                    <input type="text" name="search" defaultValue="" placeholder="Search here..."/>
                                    <button type="submit">
                                        <span><i className="icon-search"></i></span>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        {/* header-options */}
                        <div className="ltn__header-options">
                            <ul>
                                <li className="d-none">
                                    {/* ltn__currency-menu */}
                                    <div className="ltn__drop-menu ltn__currency-menu">
                                        <ul>
                                            <li><Link to="#" className="dropdown-toggle"><span className="active-currency">USD</span></Link>
                                                <ul>
                                                    <li><Link to="/login">USD - US Dollar</Link></li>
                                                    <li><Link to="/wishlist">CAD - Canada Dollar</Link></li>
                                                    <li><Link to="/register">EUR - Euro</Link></li>
                                                    <li><Link to="/account">GBP - British Pound</Link></li>
                                                    <li><Link to="/wishlist">INR - Indian Rupee</Link></li>
                                                    <li><Link to="/wishlist">BDT - Bangladesh Taka</Link></li>
                                                    <li><Link to="/wishlist">JPY - Japan Yen</Link></li>
                                                    <li><Link to="/wishlist">AUD - Australian Dollar</Link></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </div>
                                </li>
                                <li className="d-none--- ">
                                    {/* header-search-1 */}
                                    <div className="header-search-wrap d-block d-xl-none">
                                        <div className="header-search-1">
                                            <div className="search-icon">
                                                <i className="icon-search  for-search-show"></i>
                                                <i className="icon-cancel  for-search-close"></i>
                                            </div>
                                        </div>
                                        <div className="header-search-1-form">
                                            <form id="#" method="get"  action="#">
                                                <input type="text" name="search" defaultValue="" placeholder="Search here..."/>
                                                <button type="submit">
                                                    <span><i className="icon-search"></i></span>
                                                </button>
                                            </form>
                                        </div>
                                    </div>
                                </li>
                                <li className="d-none---"> 
                                    {/* user-menu */}
                                    <div className="ltn__drop-menu user-menu">
                                        <ul>
                                            <li>
                                                <Link to="#"><i className="icon-user"></i></Link>
                                                <ul>
                                                    <li><Link to="/login">Sign in</Link></li>
                                                    <li><Link to="/register">Register</Link></li>
                                                    <li><Link to="/account">My Account</Link></li>
                                                    <li><Link to="/wishlist">Wishlist</Link></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </div>
                                </li>
                                <li>
                                    {/* mini-cart 2 */}
                                    <div className="mini-cart-icon mini-cart-icon-2">
                                        <Link to="#ltn__utilize-cart-menu" className="ltn__utilize-toggle">
                                            <span className="mini-cart-icon">
                                                <i className="icon-shopping-cart"></i>
                                                <sup>2</sup>
                                            </span>
                                            <h6><span>Your Cart</span> <span className="ltn__secondary-color">$89.25</span></h6>
                                        </Link>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        {/* ltn__header-middle-area end */}

        {/* MOBILE MENU START */}
        <div className="mobile-header-menu-fullwidth mb-20 d-block d-lg-none">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        {/* Mobile Menu Button */}
                        <div className="mobile-menu-toggle d-lg-none">
                            <span>MENU</span>
                            <Link to="#ltn__utilize-mobile-menu" className="ltn__utilize-toggle">
                                <svg viewBox="0 0 800 600">
                                    <path d="M300,220 C300,220 520,220 540,220 C740,220 640,540 520,420 C440,340 300,200 300,200" id="top"></path>
                                    <path d="M300,320 L540,320" id="middle"></path>
                                    <path d="M300,210 C300,210 520,210 540,210 C740,210 640,530 520,410 C440,330 300,190 300,190" id="bottom" transform="translate(480, 320) scale(1, -1) translate(-480, -318) "></path>
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        {/* MOBILE MENU END */}
        
        {/* header-bottom-area start */}
        <div className="header-bottom-area ltn__border-top--- ltn__header-sticky  ltn__sticky-bg-white ltn__primary-bg---- menu-color-white---- d-none--- d-lg-block">
            <div className="container">
                <div className="row">
                    <div className="col-lg-3 align-self-center">
                        {/* CATEGORY-MENU-LIST START */}
                        <div className="ltn__category-menu-wrap ltn__category-dropdown-hide ltn__category-menu-with-header-menu">
                            <div className="ltn__category-menu-title">
                                <h2 className="section-bg-1--- ltn__secondary-bg text-color-white">categories</h2>
                            </div>
                            <div className="ltn__category-menu-toggle ltn__one-line-active">
                                <ul>
                                    {/* Submenu Column - unlimited */}
                                    <li className="ltn__category-menu-item ltn__category-menu-drop">
                                        <Link to="/shop"><i className="icon-shopping-bags"></i>Vegetables and Fruits </Link>
                                        <ul className="ltn__category-submenu ltn__category-column-5">
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches Clutches Clutches Clutches </Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Fresh Meat</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Fish and Seafood</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </li>
                                    {/* Submenu Column - 4 */}
                                    <li className="ltn__category-menu-item ltn__category-menu-drop">
                                        <Link to="/shop"><i className="icon-options"></i>Fresh Meat </Link>
                                        <ul className="ltn__category-submenu ltn__category-column-4">
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </li>
                                    {/* Submenu Column - 3 */}
                                    <li className="ltn__category-menu-item ltn__category-menu-drop">
                                        <Link to="/shop"><i className="icon-award"></i>Fish and Seafood</Link>
                                        <ul className="ltn__category-submenu ltn__category-column-3">
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </li>
                                    {/* Submenu Column - 2 */}
                                    <li className="ltn__category-menu-item ltn__category-menu-drop">
                                        <Link to="/shop"><i className="icon-user"></i>Butter and Cream</Link>
                                        <ul className="ltn__category-submenu ltn__category-column-2">
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </li>
                                    {/* Submenu */}
                                    <li className="ltn__category-menu-item ltn__category-menu-drop">
                                        <Link to="/shop"><i className="icon-shopping-cart"></i>Oil and Vinegar</Link>
                                        <ul className="ltn__category-submenu">
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </li>
                                    {/* Submenu */}
                                    <li className="ltn__category-menu-item ltn__category-menu-drop">
                                        <Link to="/shop"><i className="icon-tag"></i>Breads</Link>
                                        <ul className="ltn__category-submenu">
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </li>
                                    {/* Submenu */}
                                    <li className="ltn__category-menu-item ltn__category-menu-drop">
                                        <Link to="/shop"><i className="icon-shopping-bags"></i>Apple Juice </Link>
                                        <ul className="ltn__category-submenu">
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </li>
                                    {/* Submenu */}
                                    <li className="ltn__category-menu-item ltn__category-menu-drop">
                                        <Link to="/shop"><i className="icon-options"></i>Dry Nuts</Link>
                                        <ul className="ltn__category-submenu">
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </li>
                                    {/* Show more menu */}
                                    <li className="ltn__category-menu-more-item-child">
                                        <Link to="/shop"><i className="icon-shopping-bags"></i>Apple Juice</Link>
                                        <ul className="ltn__category-submenu">
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </li>
                                    <li className="ltn__category-menu-more-item-child">
                                        <Link to="/shop"><i className="icon-options"></i>Dry Nuts</Link>
                                        <ul className="ltn__category-submenu">
                                            <li className="ltn__category-submenu-title ltn__category-menu-drop"><Link to="#">Handbags</Link>
                                                <ul className="ltn__category-submenu-children">
                                                    <li><Link to="#">Clutches</Link></li>
                                                    <li><Link to="#">Cross Body</Link></li>
                                                    <li><Link to="#">Satchels</Link></li>
                                                    <li><Link to="#">Sholuder</Link></li>
                                                    <li><Link to="#">Toter</Link></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </li>
                                    <li className="ltn__category-menu-more-item-parent">
                                        <Link className="rx-default">
                                            More categories <span className="cat-thumb  icon-plus"></span> 
                                        </Link>
                                        <Link className="rx-show">
                                            close menu <span className="cat-thumb  icon-remove"></span>
                                        </Link>
                                    </li>
                                    {/* Single menu end */}
                                </ul>
                            </div>
                        </div>
                        {/* END CATEGORY-MENU-LIST */}
                    </div>
                    <div className="col-lg-7">
                        <div className="col--- header-menu-column justify-content-center---">
                            <div className="header-menu header-menu-2 text-start">
                                <nav>
                                    <div className="ltn__main-menu">
                                        <ul>
                                            <li className="menu-icon"><Link to="#">Home</Link>
                                                <ul className="sub-menu menu-pages-img-show ltn__sub-menu-col-2---">
                                                    <li>
                                                        <Link to="/">Home Style 01</Link>
                                                        <img src="/img/home-demos/home-1.jpg" alt="#" />
                                                    </li>
                                                    <li>
                                                        <Link to="/index-2">Home Style 02</Link>
                                                        <img src="/img/home-demos/home-2.jpg" alt="#" />
                                                    </li>
                                                    <li>
                                                        <Link to="/index-3">Home Style 03</Link>
                                                        <img src="/img/home-demos/home-3.jpg" alt="#" />
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="menu-icon"><Link to="#">About</Link>
                                                <ul>
                                                    <li><Link to="/about">About</Link></li>
                                                    <li><Link to="/service">Services</Link></li>
                                                    <li><Link to="/service-details">Service Details</Link></li>
                                                    <li><Link to="/portfolio">Gallery</Link></li>
                                                    <li><Link to="/portfolio-2">Gallery - 02</Link></li>
                                                    <li><Link to="/portfolio-details">Gallery Details</Link></li>
                                                    <li><Link to="/team">Team</Link></li>
                                                    <li><Link to="/team-details">Team Details</Link></li>
                                                    <li><Link to="/faq">FAQ</Link></li>
                                                    <li><Link to="/locations">Google Map Locations</Link></li>
                                                </ul>
                                            </li>
                                            <li className="menu-icon"><Link to="#">Shop</Link>
                                                <ul>
                                                    <li><Link to="/shop">Shop</Link></li>
                                                    <li><Link to="/shop-grid">Shop Grid</Link></li>
                                                    <li><Link to="/shop-left-sidebar">Shop Left sidebar</Link></li>
                                                    <li><Link to="/shop-right-sidebar">Shop right sidebar</Link></li>
                                                    <li><Link to="/product-details">Shop details </Link></li>
                                                    <li><Link to="#">Other Pages <span className="float-right">&gt;&gt;&gt;</span></Link>
                                                        <ul>
                                                            <li><Link to="/cart">Cart</Link></li>
                                                            <li><Link to="/wishlist">Wishlist</Link></li>
                                                            <li><Link to="/checkout">Checkout</Link></li>
                                                            <li><Link to="/order-tracking">Order Tracking</Link></li>
                                                            <li><Link to="/account">My Account</Link></li>
                                                            <li><Link to="/login">Sign in</Link></li>
                                                            <li><Link to="/register">Register</Link></li>
                                                        </ul>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="menu-icon"><Link to="#">News</Link>
                                                <ul>
                                                    <li><Link to="/blog">News</Link></li>
                                                    <li><Link to="/blog-grid">News Grid</Link></li>
                                                    <li><Link to="/blog-left-sidebar">News Left sidebar</Link></li>
                                                    <li><Link to="/blog-right-sidebar">News Right sidebar</Link></li>
                                                    <li><Link to="/blog-details">News details</Link></li>
                                                </ul>
                                            </li>
                                            <li className="menu-icon"><Link to="#">Pages</Link>
                                                <ul className="mega-menu">
                                                    <li><Link to="#">Inner Pages</Link>
                                                        <ul>
                                                            <li><Link to="/portfolio">Gallery</Link></li>
                                                            <li><Link to="/portfolio-2">Gallery - 02</Link></li>
                                                            <li><Link to="/portfolio-details">Gallery Details</Link></li>
                                                            <li><Link to="/team">Team</Link></li>
                                                            <li><Link to="/team-details">Team Details</Link></li>
                                                            <li><Link to="/faq">FAQ</Link></li>
                                                        </ul>
                                                    </li>
                                                    <li><Link to="#">Inner Pages</Link>
                                                        <ul>
                                                            <li><Link to="/history">History</Link></li>
                                                            <li><Link to="/contact">Appointment</Link></li>
                                                            <li><Link to="/locations">Google Map Locations</Link></li>
                                                            <li><Link to="/404">404</Link></li>
                                                            <li><Link to="/contact">Contact</Link></li>
                                                            <li><Link to="/coming-soon">Coming Soon</Link></li>
                                                        </ul>
                                                    </li>
                                                    <li><Link to="#">Shop Pages</Link>
                                                        <ul>
                                                            <li><Link to="/shop">Shop</Link></li>
                                                            <li><Link to="/shop-left-sidebar">Shop Left sidebar</Link></li>
                                                            <li><Link to="/shop-right-sidebar">Shop right sidebar</Link></li>
                                                            <li><Link to="/shop-grid">Shop Grid</Link></li>
                                                            <li><Link to="/product-details">Shop details </Link></li>
                                                            <li><Link to="/cart">Cart</Link></li>
                                                        </ul>
                                                    </li>
                                                    <li><Link to="/shop"><img src="/img/banner/menu-banner-1.png" alt="#" /></Link>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li><Link to="/contact">Contact</Link></li>
                                        </ul>
                                    </div>
                                </nav>
                            </div>
                        </div>

                    </div>
                    <div className="col-lg-2 align-self-center d-none d-xl-block">
                        <div className="header-contact-info text-end">
                            <a className="font-weight-6 ltn__primary-color" href="tel:+123456789"><span className="ltn__secondary-color"><i className="icon-call font-weight-7"></i></span> +123-456-789-10</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        {/* header-bottom-area end */}
    </header>
    {/* HEADER AREA END */}

    {/* Utilize Cart Menu Start */}
    <div id="ltn__utilize-cart-menu" className="ltn__utilize ltn__utilize-cart-menu">
        <div className="ltn__utilize-menu-inner ltn__scrollbar">
            <div className="ltn__utilize-menu-head">
                <span className="ltn__utilize-menu-title">Cart</span>
                <button className="ltn__utilize-close">×</button>
            </div>
            <div className="mini-cart-product-area ltn__scrollbar">
                <div className="mini-cart-item clearfix">
                    <div className="mini-cart-img">
                        <Link to="#"><img src="/img/product/1.png" alt="Image" /></Link>
                        <span className="mini-cart-item-delete"><i className="icon-cancel"></i></span>
                    </div>
                    <div className="mini-cart-info">
                        <h6><Link to="#">Antiseptic Spray</Link></h6>
                        <span className="mini-cart-quantity">1 x $65.00</span>
                    </div>
                </div>
                <div className="mini-cart-item clearfix">
                    <div className="mini-cart-img">
                        <Link to="#"><img src="/img/product/2.png" alt="Image" /></Link>
                        <span className="mini-cart-item-delete"><i className="icon-cancel"></i></span>
                    </div>
                    <div className="mini-cart-info">
                        <h6><Link to="#">Digital Stethoscope</Link></h6>
                        <span className="mini-cart-quantity">1 x $85.00</span>
                    </div>
                </div>
                <div className="mini-cart-item clearfix">
                    <div className="mini-cart-img">
                        <Link to="#"><img src="/img/product/3.png" alt="Image" /></Link>
                        <span className="mini-cart-item-delete"><i className="icon-cancel"></i></span>
                    </div>
                    <div className="mini-cart-info">
                        <h6><Link to="#">Cosmetic Containers</Link></h6>
                        <span className="mini-cart-quantity">1 x $92.00</span>
                    </div>
                </div>
                <div className="mini-cart-item clearfix">
                    <div className="mini-cart-img">
                        <Link to="#"><img src="/img/product/4.png" alt="Image" /></Link>
                        <span className="mini-cart-item-delete"><i className="icon-cancel"></i></span>
                    </div>
                    <div className="mini-cart-info">
                        <h6><Link to="#">Thermometer Gun</Link></h6>
                        <span className="mini-cart-quantity">1 x $68.00</span>
                    </div>
                </div>
            </div>
            <div className="mini-cart-footer">
                <div className="mini-cart-sub-total">
                    <h5>Subtotal: <span>$310.00</span></h5>
                </div>
                <div className="btn-wrapper">
                    <Link to="/cart" className="theme-btn-1 btn btn-effect-1">View Cart</Link>
                    <Link to="/cart" className="theme-btn-2 btn btn-effect-2">Checkout</Link>
                </div>
                <p>Free Shipping on All Orders Over $100!</p>
            </div>

        </div>
    </div>
    {/* Utilize Cart Menu End */}

    {/* Utilize Mobile Menu Start */}
    <div id="ltn__utilize-mobile-menu" className="ltn__utilize ltn__utilize-mobile-menu">
        <div className="ltn__utilize-menu-inner ltn__scrollbar">
            <div className="ltn__utilize-menu-head">
                <div className="site-logo">
                    <Link to="/"><img src="/img/logo.png" alt="Logo" /></Link>
                </div>
                <button className="ltn__utilize-close">×</button>
            </div>
            <div className="ltn__utilize-menu-search-form">
                <form action="#">
                    <input type="text" placeholder="Search..." />
                    <button><i className="fas fa-search"></i></button>
                </form>
            </div>
            <div className="ltn__utilize-menu">
                <ul>
                    <li><Link to="#">Home</Link>
                        <ul className="sub-menu">
                            <li><Link to="/">Home Style 01</Link></li>
                            <li><Link to="/index-2">Home Style 02</Link></li>
                            <li><Link to="/index-3">Home Style 03</Link></li>
                        </ul>
                    </li>
                    <li><Link to="#">About</Link>
                        <ul className="sub-menu">
                            <li><Link to="/about">About</Link></li>
                            <li><Link to="/service">Services</Link></li>
                            <li><Link to="/service-details">Service Details</Link></li>
                            <li><Link to="/portfolio">Portfolio</Link></li>
                            <li><Link to="/portfolio-2">Portfolio - 02</Link></li>
                            <li><Link to="/portfolio-details">Portfolio Details</Link></li>
                            <li><Link to="/team">Team</Link></li>
                            <li><Link to="/team-details">Team Details</Link></li>
                            <li><Link to="/faq">FAQ</Link></li>
                            <li><Link to="/locations">Google Map Locations</Link></li>
                        </ul>
                    </li>
                    <li><Link to="#">Shop</Link>
                        <ul className="sub-menu">
                            <li><Link to="/shop">Shop</Link></li>
                            <li><Link to="/shop-grid">Shop Grid</Link></li>
                            <li><Link to="/shop-left-sidebar">Shop Left sidebar</Link></li>
                            <li><Link to="/shop-right-sidebar">Shop right sidebar</Link></li>
                            <li><Link to="/product-details">Shop details </Link></li>
                            <li><Link to="/cart">Cart</Link></li>
                            <li><Link to="/wishlist">Wishlist</Link></li>
                            <li><Link to="/checkout">Checkout</Link></li>
                            <li><Link to="/order-tracking">Order Tracking</Link></li>
                            <li><Link to="/account">My Account</Link></li>
                            <li><Link to="/login">Sign in</Link></li>
                            <li><Link to="/register">Register</Link></li>
                        </ul>
                    </li>
                    <li><Link to="#">News</Link>
                        <ul className="sub-menu">
                            <li><Link to="/blog">News</Link></li>
                            <li><Link to="/blog-grid">News Grid</Link></li>
                            <li><Link to="/blog-left-sidebar">News Left sidebar</Link></li>
                            <li><Link to="/blog-right-sidebar">News Right sidebar</Link></li>
                            <li><Link to="/blog-details">News details</Link></li>
                        </ul>
                    </li>
                    <li><Link to="#">Pages</Link>
                        <ul className="sub-menu">
                            <li><Link to="/about">About</Link></li>
                            <li><Link to="/service">Services</Link></li>
                            <li><Link to="/service-details">Service Details</Link></li>
                            <li><Link to="/portfolio">Portfolio</Link></li>
                            <li><Link to="/portfolio-2">Portfolio - 02</Link></li>
                            <li><Link to="/portfolio-details">Portfolio Details</Link></li>
                            <li><Link to="/team">Team</Link></li>
                            <li><Link to="/team-details">Team Details</Link></li>
                            <li><Link to="/faq">FAQ</Link></li>
                            <li><Link to="/history">History</Link></li>
                            <li><Link to="/add-listing">Add Listing</Link></li>
                            <li><Link to="/locations">Google Map Locations</Link></li>
                            <li><Link to="/404">404</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                            <li><Link to="/coming-soon">Coming Soon</Link></li>
                        </ul>
                    </li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>
            </div>
            <div className="ltn__utilize-buttons ltn__utilize-buttons-2">
                <ul>
                    <li>
                        <Link to="/account" title="My Account">
                            <span className="utilize-btn-icon">
                                <i className="far fa-user"></i>
                            </span>
                            My Account
                        </Link>
                    </li>
                    <li>
                        <Link to="/wishlist" title="Wishlist">
                            <span className="utilize-btn-icon">
                                <i className="far fa-heart"></i>
                                <sup>3</sup>
                            </span>
                            Wishlist
                        </Link>
                    </li>
                    <li>
                        <Link to="/cart" title="Shoping Cart">
                            <span className="utilize-btn-icon">
                                <i className="fas fa-shopping-cart"></i>
                                <sup>5</sup>
                            </span>
                            Shoping Cart
                        </Link>
                    </li>
                </ul>
            </div>
            <div className="ltn__social-media-2">
                <ul>
                    <li><Link to="#" title="Facebook"><i className="fab fa-facebook-f"></i></Link></li>
                    <li><Link to="#" title="Twitter"><i className="fab fa-twitter"></i></Link></li>
                    <li><Link to="#" title="Linkedin"><i className="fab fa-linkedin"></i></Link></li>
                    <li><Link to="#" title="Instagram"><i className="fab fa-instagram"></i></Link></li>
                </ul>
            </div>
        </div>
    </div>
    {/* Utilize Mobile Menu End */}

    <div className="ltn__utilize-overlay"></div>    

    {/* SLIDER AREA START (slider-3) */}
    <div className="ltn__slider-area ltn__slider-3---  section-bg-1--- mt-30">
        <div className="container">
            <div className="row">
                <div className="col-lg-7">
                    <div className="ltn__slide-active-2 slick-slide-arrow-1 slick-slide-dots-1 mb-30">
                        {/* ltn__slide-item */}
                        <div className="ltn__slide-item ltn__slide-item-10 section-bg-1 bg-image" data-bs-bg="img/slider/71.jpg">
                            <div className="ltn__slide-item-inner">
                                <div className="container">
                                    <div className="row">
                                        <div className="col-lg-7 col-md-7 col-sm-7 align-self-center">
                                            <div className="slide-item-info">
                                                <div className="slide-item-info-inner ltn__slide-animation">
                                                    <h6 className="slide-sub-title ltn__secondary-color animated">Up To 50% Off Today Only!</h6>
                                                    <h1 className="slide-title  animated">Gold Standard <br />Pre-Workout</h1>
                                                    <div className="slide-brief animated d-none">
                                                        <p>Predictive analytics is drastically changing the real estate industry. In the past, providing data for quick</p>
                                                    </div>
                                                    <h5 className="color-orange  animated">Starting at &16.99</h5>
                                                    <div className="btn-wrapper  animated">
                                                        <Link to="/shop" className="theme-btn-1 btn btn-effect-1">Shop now</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-5 col-md-5 col-sm-5 align-self-center">
                                            <div className="slide-item-img">
                                                {/* <Link to="/shop"><img src="/img/product/1.png" alt="Image" /></Link> */}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* ltn__slide-item */}
                        <div className="ltn__slide-item ltn__slide-item-10 section-bg-1 bg-image" data-bs-bg="img/slider/62.jpg">
                            <div className="ltn__slide-item-inner">
                                <div className="container">
                                    <div className="row">
                                        <div className="col-lg-7 col-md-7 col-sm-7 align-self-center">
                                            <div className="slide-item-info">
                                                <div className="slide-item-info-inner ltn__slide-animation">
                                                    <h4 className="slide-sub-title ltn__secondary-color animated text-uppercase">Welcome to our shop</h4>
                                                    <h1 className="slide-title  animated">TGold Standard <br />Pre-Workout</h1>
                                                    <div className="slide-brief animated d-none">
                                                        <p>Predictive analytics is drastically changing the real estate industry. In the past, providing data for quick</p>
                                                    </div>
                                                    <div className="btn-wrapper  animated">
                                                        <Link to="/shop" className="theme-btn-1 btn btn-effect-1 text-uppercase">Shop now</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-5 col-md-5 col-sm-5 align-self-center">
                                            <div className="slide-item-img">
                                                {/* <Link to="/shop"><img src="/img/slider/62.jpg" alt="Image" /></Link> */}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-5">
                    <div className="ltn__banner-item">
                        <div className="ltn__banner-img">
                            <Link to="/shop"><img src="/img/banner/17.jpg" alt="Banner Image" /></Link>
                        </div>
                    </div>
                    <div className="ltn__banner-item">
                        <div className="ltn__banner-img">
                            <Link to="/shop"><img src="/img/banner/18.jpg" alt="Banner Image" /></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* SLIDER AREA END */}
    
    {/* CATEGORY AREA START */}
    <div className="ltn__category-area section-bg-1-- pt-30 pb-50">
        <div className="container">
            <div className="row ltn__category-slider-active-six slick-arrow-1 border-bottom">
                <div className="col-12">
                    <div className="ltn__category-item ltn__category-item-6 text-center">
                        <div className="ltn__category-item-img">
                            <Link to="/shop">
                                <i className="fas fa-notes-medical"></i>
                            </Link>
                        </div>
                        <div className="ltn__category-item-name">
                            <h6><Link to="/shop">Best Deals</Link></h6>
                        </div>
                    </div>
                </div>
                <div className="col-12">
                    <div className="ltn__category-item ltn__category-item-6 text-center">
                        <div className="ltn__category-item-img">
                            <Link to="/shop">
                                <i className="fas fa-box-tissue"></i>
                            </Link>
                        </div>
                        <div className="ltn__category-item-name">
                            <h6><Link to="/shop">Germs Pads</Link></h6>
                        </div>
                    </div>
                </div>
                <div className="col-12">
                    <div className="ltn__category-item ltn__category-item-6 text-center">
                        <div className="ltn__category-item-img">
                            <Link to="/shop">
                                <i className="fas fa-pump-medical"></i>
                            </Link>
                        </div>
                        <div className="ltn__category-item-name">
                            <h6><Link to="/shop">Accessories</Link></h6>
                        </div>
                    </div>
                </div>
                <div className="col-12">
                    <div className="ltn__category-item ltn__category-item-6 text-center">
                        <div className="ltn__category-item-img">
                            <Link to="/shop">
                                <i className="fas fa-bong"></i>
                            </Link>
                        </div>
                        <div className="ltn__category-item-name">
                            <h6><Link to="/shop">Medicine Cap</Link></h6>
                        </div>
                    </div>
                </div>
                <div className="col-12">
                    <div className="ltn__category-item ltn__category-item-6 text-center">
                        <div className="ltn__category-item-img">
                            <Link to="/shop">
                                <i className="fas fa-tooth"></i>
                            </Link>
                        </div>
                        <div className="ltn__category-item-name">
                            <h6><Link to="/shop">Dental Item</Link></h6>
                        </div>
                    </div>
                </div>
                <div className="col-12">
                    <div className="ltn__category-item ltn__category-item-6 text-center">
                        <div className="ltn__category-item-img">
                            <Link to="/shop">
                                <i className="fas fa-microscope"></i>
                            </Link>
                        </div>
                        <div className="ltn__category-item-name">
                            <h6><Link to="/shop">Best Deals</Link></h6>
                        </div>
                    </div>
                </div>
                <div className="col-12">
                    <div className="ltn__category-item ltn__category-item-6 text-center">
                        <div className="ltn__category-item-img">
                            <Link to="/shop">
                                <i className="fas fa-syringe"></i>
                            </Link>
                        </div>
                        <div className="ltn__category-item-name">
                            <h6><Link to="/shop">All Products</Link></h6>
                        </div>
                    </div>
                </div>
                <div className="col-12">
                    <div className="ltn__category-item ltn__category-item-6 text-center">
                        <div className="ltn__category-item-img">
                            <Link to="/shop">
                                <i className="fas fa-stethoscope"></i>
                            </Link>
                        </div>
                        <div className="ltn__category-item-name">
                            <h6><Link to="/shop">Germs Pads</Link></h6>
                        </div>
                    </div>
                </div>
                <div className="col-12">
                    <div className="ltn__category-item ltn__category-item-6 text-center">
                        <div className="ltn__category-item-img">
                            <Link to="/shop">
                                <i className="fas fa-hand-holding-medical"></i>
                            </Link>
                        </div>
                        <div className="ltn__category-item-name">
                            <h6><Link to="/shop">Accessories</Link></h6>
                        </div>
                    </div>
                </div>
                <div className="col-12">
                    <div className="ltn__category-item ltn__category-item-6 text-center">
                        <div className="ltn__category-item-img">
                            <Link to="/shop">
                                <i className="fas fa-procedures"></i>
                            </Link>
                        </div>
                        <div className="ltn__category-item-name">
                            <h6><Link to="/shop">Medicine Cap</Link></h6>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* CATEGORY AREA END */}

    {/* PRODUCT AREA START (product-item-3) */}
    <div className="ltn__product-area ltn__product-gutter  no-product-ratting pt-20--- pt-65  pb-70">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="section-title-area ltn__section-title-2 text-center">
                        <h1 className="section-title">Featured Products</h1>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-lg-3">
                    <div className="row">
                        <div className="col-lg-12 col-sm-6">
                            <div className="ltn__banner-item">
                                <div className="ltn__banner-img">
                                    <Link to="/shop"><img src="/img/banner/11.jpg" alt="Banner Image" /></Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-12 col-sm-6">
                            <div className="ltn__banner-item">
                                <div className="ltn__banner-img">
                                    <Link to="/shop"><img src="/img/banner/12.jpg" alt="Banner Image" /></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-9">
                    <div className="row ltn__tab-product-slider-one-active--- slick-arrow-1">
                        {/* ltn__product-item */}
                        <div className="col-lg-3--- col-md-4 col-sm-6 col-6">
                            <div className="ltn__product-item ltn__product-item-2 text-left">
                                <div className="product-img">
                                    <Link to="/product-details"><img src="/img/product/1.png" alt="#" /></Link>
                                    <div className="product-badge">
                                        <ul>
                                            <li className="sale-badge">New</li>
                                        </ul>
                                    </div>
                                    <div className="product-hover-action">
                                        <ul>
                                            <li>
                                                <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                                    <i className="far fa-eye"></i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                                    <i className="fas fa-shopping-cart"></i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                                    <i className="far fa-heart"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="product-info">
                                    <div className="product-ratting">
                                        <ul>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                            <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                        </ul>
                                    </div>
                                    <h2 className="product-title"><Link to="/product-details">Antiseptic Spray</Link></h2>
                                    <div className="product-price">
                                        <span>$32.00</span>
                                        <del>$46.00</del>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-lg-3--- col-md-4 col-sm-6 col-6">
                            <div className="ltn__product-item ltn__product-item-2 text-left">
                                <div className="product-img">
                                    <Link to="/product-details"><img src="/img/product/2.png" alt="#" /></Link>
                                    <div className="product-hover-action">
                                        <ul>
                                            <li>
                                                <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                                    <i className="far fa-eye"></i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                                    <i className="fas fa-shopping-cart"></i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                                    <i className="far fa-heart"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="product-info">
                                    <div className="product-ratting">
                                        <ul>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                            <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                        </ul>
                                    </div>
                                    <h2 className="product-title"><Link to="/product-details">Digital Stethoscope</Link></h2>
                                    <div className="product-price">
                                        <span>$25.00</span>
                                        <del>$35.00</del>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-lg-3--- col-md-4 col-sm-6 col-6">
                            <div className="ltn__product-item ltn__product-item-2 text-left">
                                <div className="product-img">
                                    <Link to="/product-details"><img src="/img/product/3.png" alt="#" /></Link>
                                    <div className="product-badge">
                                        <ul>
                                            <li className="sale-badge">New</li>
                                        </ul>
                                    </div>
                                    <div className="product-hover-action">
                                        <ul>
                                            <li>
                                                <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                                    <i className="far fa-eye"></i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                                    <i className="fas fa-shopping-cart"></i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                                    <i className="far fa-heart"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="product-info">
                                    <div className="product-ratting">
                                        <ul>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                            <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                        </ul>
                                    </div>
                                    <h2 className="product-title"><Link to="/product-details">Cosmetic Containers</Link></h2>
                                    <div className="product-price">
                                        <span>$75.00</span>
                                        <del>$92.00</del>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-lg-3--- col-md-4 col-sm-6 col-6">
                            <div className="ltn__product-item ltn__product-item-2 text-left">
                                <div className="product-img">
                                    <Link to="/product-details"><img src="/img/product/4.png" alt="#" /></Link>
                                    <div className="product-badge">
                                        <ul>
                                            <li className="sale-badge">New</li>
                                        </ul>
                                    </div>
                                    <div className="product-hover-action">
                                        <ul>
                                            <li>
                                                <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                                    <i className="far fa-eye"></i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                                    <i className="fas fa-shopping-cart"></i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                                    <i className="far fa-heart"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="product-info">
                                    <div className="product-ratting">
                                        <ul>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                            <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                        </ul>
                                    </div>
                                    <h2 className="product-title"><Link to="/product-details">Cosmetic Containers</Link></h2>
                                    <div className="product-price">
                                        <span>$78.00</span>
                                        <del>$85.00</del>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-lg-3--- col-md-4 col-sm-6 col-6">
                            <div className="ltn__product-item ltn__product-item-2 text-left">
                                <div className="product-img">
                                    <Link to="/product-details"><img src="/img/product/5.png" alt="#" /></Link>
                                    <div className="product-badge">
                                        <ul>
                                            <li className="sale-badge">New</li>
                                        </ul>
                                    </div>
                                    <div className="product-hover-action">
                                        <ul>
                                            <li>
                                                <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                                    <i className="far fa-eye"></i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                                    <i className="fas fa-shopping-cart"></i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                                    <i className="far fa-heart"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="product-info">
                                    <div className="product-ratting">
                                        <ul>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                            <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                        </ul>
                                    </div>
                                    <h2 className="product-title"><Link to="/product-details">Blue Hand Gloves</Link></h2>
                                    <div className="product-price">
                                        <span>$150.00</span>
                                        <del>$180.00</del>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* ltn__product-item */}
                        <div className="col-lg-3--- col-md-4 col-sm-6 col-6">
                            <div className="ltn__product-item ltn__product-item-2 text-left">
                                <div className="product-img">
                                    <Link to="/product-details"><img src="/img/product/6.png" alt="#" /></Link>
                                    <div className="product-badge">
                                        <ul>
                                            <li className="sale-badge">New</li>
                                        </ul>
                                    </div>
                                    <div className="product-hover-action">
                                        <ul>
                                            <li>
                                                <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                                    <i className="far fa-eye"></i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                                    <i className="fas fa-shopping-cart"></i>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                                    <i className="far fa-heart"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="product-info">
                                    <div className="product-ratting">
                                        <ul>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                            <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                            <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                        </ul>
                                    </div>
                                    <h2 className="product-title"><Link to="/product-details">Thermometer Gun</Link></h2>
                                    <div className="product-price">
                                        <span>$150.00</span>
                                        <del>$180.00</del>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*  */}
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* PRODUCT AREA END */}

    {/* COUNTDOWN AREA START */}
    <div className="ltn__call-to-action-area section-bg-1 bg-image pt-120 pb-120" data-bs-bg="img/bg/25.jpg">
        <div className="container">
            <div className="row">
                <div className="col-lg-7">
                    <div className="call-to-action-inner text-color-white--- text-center---">
                        <div className="section-title-area ltn__section-title-2--- text-center---">
                            <h6 className="ltn__secondary-color">Todays Hot Offer</h6>
                            <h1 className="section-title">Free Covid-19 Vaccine<br />Campaign Ticket</h1>
                            <p>Cur tantas regiones barbarorum obiit, tot maria transmist <br />
                                summo bono fruitur id est voluptate barbarorum </p>
                        </div>
                        <div className="ltn__countdown ltn__countdown-3 bg-white--" data-countdown="2023/10/28"></div>
                        <div className="btn-wrapper animated">
                            <Link to="/contact" className="theme-btn-1 btn btn-effect-1 text-uppercase">Book Now</Link>
                            <Link to="/shop" className="ltn__secondary-color text-decoration-underline">Deal of The Day</Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-5">
                    {/* <img src="/img/banner/15.png" alt="#" /> */}
                </div>
            </div>
        </div>
    </div>
    {/* COUNTDOWN AREA END */}

    {/* PRODUCT AREA START (product-item-3) */}
    <div className="ltn__product-area ltn__product-gutter  no-product-ratting pt-115 pb-70---">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="section-title-area ltn__section-title-2 text-center">
                        <h1 className="section-title">Trending Products</h1>
                    </div>
                </div>
            </div>
            <div className="row ltn__tab-product-slider-one-active slick-arrow-1">
                {/* ltn__product-item */}
                <div className="col-lg-3 col-md-4 col-sm-6 col-6">
                    <div className="ltn__product-item ltn__product-item-3 text-center">
                        <div className="product-img">
                            <Link to="/product-details"><img src="/img/product/1.png" alt="#" /></Link>
                            <div className="product-badge">
                                <ul>
                                    <li className="sale-badge">New</li>
                                </ul>
                            </div>
                            <div className="product-hover-action">
                                <ul>
                                    <li>
                                        <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                            <i className="far fa-eye"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                            <i className="fas fa-shopping-cart"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                            <i className="far fa-heart"></i></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="product-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Antiseptic Spray</Link></h2>
                            <div className="product-price">
                                <span>$32.00</span>
                                <del>$46.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ltn__product-item */}
                <div className="col-lg-3 col-md-4 col-sm-6 col-6">
                    <div className="ltn__product-item ltn__product-item-3 text-center">
                        <div className="product-img">
                            <Link to="/product-details"><img src="/img/product/2.png" alt="#" /></Link>
                            <div className="product-hover-action">
                                <ul>
                                    <li>
                                        <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                            <i className="far fa-eye"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                            <i className="fas fa-shopping-cart"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                            <i className="far fa-heart"></i></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="product-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Digital Stethoscope</Link></h2>
                            <div className="product-price">
                                <span>$25.00</span>
                                <del>$35.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ltn__product-item */}
                <div className="col-lg-3 col-md-4 col-sm-6 col-6">
                    <div className="ltn__product-item ltn__product-item-3 text-center">
                        <div className="product-img">
                            <Link to="/product-details"><img src="/img/product/3.png" alt="#" /></Link>
                            <div className="product-badge">
                                <ul>
                                    <li className="sale-badge">New</li>
                                </ul>
                            </div>
                            <div className="product-hover-action">
                                <ul>
                                    <li>
                                        <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                            <i className="far fa-eye"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                            <i className="fas fa-shopping-cart"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                            <i className="far fa-heart"></i></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="product-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Cosmetic Containers</Link></h2>
                            <div className="product-price">
                                <span>$75.00</span>
                                <del>$92.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ltn__product-item */}
                <div className="col-lg-3 col-md-4 col-sm-6 col-6">
                    <div className="ltn__product-item ltn__product-item-3 text-center">
                        <div className="product-img">
                            <Link to="/product-details"><img src="/img/product/4.png" alt="#" /></Link>
                            <div className="product-badge">
                                <ul>
                                    <li className="sale-badge">New</li>
                                </ul>
                            </div>
                            <div className="product-hover-action">
                                <ul>
                                    <li>
                                        <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                            <i className="far fa-eye"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                            <i className="fas fa-shopping-cart"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                            <i className="far fa-heart"></i></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="product-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Cosmetic Containers</Link></h2>
                            <div className="product-price">
                                <span>$78.00</span>
                                <del>$85.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ltn__product-item */}
                <div className="col-lg-3 col-md-4 col-sm-6 col-6">
                    <div className="ltn__product-item ltn__product-item-3 text-center">
                        <div className="product-img">
                            <Link to="/product-details"><img src="/img/product/5.png" alt="#" /></Link>
                            <div className="product-hover-action">
                                <ul>
                                    <li>
                                        <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                            <i className="far fa-eye"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                            <i className="fas fa-shopping-cart"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                            <i className="far fa-heart"></i></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="product-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Digital Stethoscope</Link></h2>
                            <div className="product-price">
                                <span>$25.00</span>
                                <del>$35.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/*  */}
            </div>
        </div>
    </div>
    {/* PRODUCT AREA END */}

    {/* BANNER AREA START */}
    <div className="ltn__banner-area mt-120---">
        <div className="container">
            <div className="row ltn__custom-gutter--- justify-content-center">
                <div className="col-lg-4 col-sm-6">
                    <div className="ltn__banner-item">
                        <div className="ltn__banner-img">
                            <Link to="/shop"><img src="/img/banner/23.jpg" alt="Banner Image" /></Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-sm-6">
                    <div className="ltn__banner-item">
                        <div className="ltn__banner-img">
                            <Link to="/shop"><img src="/img/banner/21.jpg" alt="Banner Image" /></Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-sm-6">
                    <div className="ltn__banner-item">
                        <div className="ltn__banner-img">
                            <Link to="/shop"><img src="/img/banner/23.jpg" alt="Banner Image" /></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* BANNER AREA END */}

    {/* SMALL PRODUCT LIST AREA START */}
    <div className="ltn__small-product-list-area section-bg-1 pt-115 pb-90 mt-90">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="section-title-area ltn__section-title-2 text-center">
                        <h1 className="section-title">Featured Products</h1>
                    </div>
                </div>
            </div>
            <div className="row">
                {/* small-product-item */}
                <div className="col-lg-4 col-md-6 col-12">
                    <div className="ltn__small-product-item">
                        <div className="small-product-item-img">
                            <Link to="/product-details"><img src="/img/product/1.png" alt="Image" /></Link>
                        </div>
                        <div className="small-product-item-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Antiseptic Spray</Link></h2>
                            <div className="product-price">
                                <span>$129.00</span>
                                <del>$140.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* small-product-item */}
                <div className="col-lg-4 col-md-6 col-12">
                    <div className="ltn__small-product-item">
                        <div className="small-product-item-img">
                            <Link to="/product-details"><img src="/img/product/2.png" alt="Image" /></Link>
                        </div>
                        <div className="small-product-item-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Digital Stethoscope</Link></h2>
                            <div className="product-price">
                                <span>$145.00</span>
                                <del>$155.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* small-product-item */}
                <div className="col-lg-4 col-md-6 col-12">
                    <div className="ltn__small-product-item">
                        <div className="small-product-item-img">
                            <Link to="/product-details"><img src="/img/product/3.png" alt="Image" /></Link>
                        </div>
                        <div className="small-product-item-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Thermometer Gun</Link></h2>
                            <div className="product-price">
                                
                                <span>$135.00</span>
                                <del>$145.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* small-product-item */}
                <div className="col-lg-4 col-md-6 col-12">
                    <div className="ltn__small-product-item">
                        <div className="small-product-item-img">
                            <Link to="/product-details"><img src="/img/product/4.png" alt="Image" /></Link>
                        </div>
                        <div className="small-product-item-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Tail Light Lens</Link></h2>
                            <div className="product-price">
                                
                                <span>$149.00</span>
                                <del>$162.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* small-product-item */}
                <div className="col-lg-4 col-md-6 col-12">
                    <div className="ltn__small-product-item">
                        <div className="small-product-item-img">
                            <Link to="/product-details"><img src="/img/product/5.png" alt="Image" /></Link>
                        </div>
                        <div className="small-product-item-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Coil Spring Kit</Link></h2>
                            <div className="product-price">
                                
                                <span>$140.00</span>
                                <del>$150.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* small-product-item */}
                <div className="col-lg-4 col-md-6 col-12">
                    <div className="ltn__small-product-item">
                        <div className="small-product-item-img">
                            <Link to="/product-details"><img src="/img/product/6.png" alt="Image" /></Link>
                        </div>
                        <div className="small-product-item-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Cosmetic Containers</Link></h2>
                            <div className="product-price">
                                
                                <span>$110.00</span>
                                <del>$120.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* small-product-item */}
                <div className="col-lg-4 col-md-6 col-12">
                    <div className="ltn__small-product-item">
                        <div className="small-product-item-img">
                            <Link to="/product-details"><img src="/img/product/7.png" alt="Image" /></Link>
                        </div>
                        <div className="small-product-item-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Digital Stethoscope</Link></h2>
                            <div className="product-price">
                                
                                <span>$130.00</span>
                                <del>$150.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* small-product-item */}
                <div className="col-lg-4 col-md-6 col-12">
                    <div className="ltn__small-product-item">
                        <div className="small-product-item-img">
                            <Link to="/product-details"><img src="/img/product/8.png" alt="Image" /></Link>
                        </div>
                        <div className="small-product-item-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Thermometer Gun</Link></h2>
                            <div className="product-price">
                                
                                <span>$180.00</span>
                                <del>$190.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* small-product-item */}
                <div className="col-lg-4 col-md-6 col-12">
                    <div className="ltn__small-product-item">
                        <div className="small-product-item-img">
                            <Link to="/product-details"><img src="/img/product/9.png" alt="Image" /></Link>
                        </div>
                        <div className="small-product-item-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Cosmetic Containers</Link></h2>
                            <div className="product-price">
                                
                                <span>$125.00</span>
                                <del>$145.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/*  */}
            </div>
        </div>
    </div>
    {/* SMALL PRODUCT LIST AREA END */}

    {/* PRODUCT AREA START (product-item-3) */}
    <div className="ltn__product-area ltn__product-gutter pt-115 pb-70">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="section-title-area ltn__section-title-2 text-center">
                        <h1 className="section-title">Best Selling Item</h1>
                    </div>
                </div>
            </div>
            <div className="row ltn__tab-product-slider-one-active--- slick-arrow-1">
                {/* ltn__product-item */}
                <div className="col-lg-3 col-md-4 col-sm-6 col-6">
                    <div className="ltn__product-item ltn__product-item-3 text-left">
                        <div className="product-img">
                            <Link to="/product-details"><img src="/img/product-2/1.png" alt="#" /></Link>
                            <div className="product-badge">
                                <ul>
                                    <li className="sale-badge">New</li>
                                </ul>
                            </div>
                            <div className="product-hover-action">
                                <ul>
                                    <li>
                                        <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                            <i className="far fa-eye"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                            <i className="fas fa-shopping-cart"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                            <i className="far fa-heart"></i></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="product-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Antiseptic Spray</Link></h2>
                            <div className="product-price">
                                <span>$32.00</span>
                                <del>$46.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ltn__product-item */}
                <div className="col-lg-3 col-md-4 col-sm-6 col-6">
                    <div className="ltn__product-item ltn__product-item-3 text-left">
                        <div className="product-img">
                            <Link to="/product-details"><img src="/img/product-2/2.png" alt="#" /></Link>
                            <div className="product-hover-action">
                                <ul>
                                    <li>
                                        <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                            <i className="far fa-eye"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                            <i className="fas fa-shopping-cart"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                            <i className="far fa-heart"></i></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="product-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Digital Stethoscope</Link></h2>
                            <div className="product-price">
                                <span>$25.00</span>
                                <del>$35.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ltn__product-item */}
                <div className="col-lg-3 col-md-4 col-sm-6 col-6">
                    <div className="ltn__product-item ltn__product-item-3 text-left">
                        <div className="product-img">
                            <Link to="/product-details"><img src="/img/product-2/3.png" alt="#" /></Link>
                            <div className="product-badge">
                                <ul>
                                    <li className="sale-badge">New</li>
                                </ul>
                            </div>
                            <div className="product-hover-action">
                                <ul>
                                    <li>
                                        <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                            <i className="far fa-eye"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                            <i className="fas fa-shopping-cart"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                            <i className="far fa-heart"></i></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="product-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Cosmetic Containers</Link></h2>
                            <div className="product-price">
                                <span>$75.00</span>
                                <del>$92.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ltn__product-item */}
                <div className="col-lg-3 col-md-4 col-sm-6 col-6">
                    <div className="ltn__product-item ltn__product-item-3 text-left">
                        <div className="product-img">
                            <Link to="/product-details"><img src="/img/product-2/4.png" alt="#" /></Link>
                            <div className="product-badge">
                                <ul>
                                    <li className="sale-badge">New</li>
                                </ul>
                            </div>
                            <div className="product-hover-action">
                                <ul>
                                    <li>
                                        <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                            <i className="far fa-eye"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                            <i className="fas fa-shopping-cart"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                            <i className="far fa-heart"></i></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="product-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Cosmetic Containers</Link></h2>
                            <div className="product-price">
                                <span>$78.00</span>
                                <del>$85.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ltn__product-item */}
                <div className="col-lg-3 col-md-4 col-sm-6 col-6">
                    <div className="ltn__product-item ltn__product-item-3 text-left">
                        <div className="product-img">
                            <Link to="/product-details"><img src="/img/product-2/5.png" alt="#" /></Link>
                            <div className="product-badge">
                                <ul>
                                    <li className="sale-badge">New</li>
                                </ul>
                            </div>
                            <div className="product-hover-action">
                                <ul>
                                    <li>
                                        <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                            <i className="far fa-eye"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                            <i className="fas fa-shopping-cart"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                            <i className="far fa-heart"></i></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="product-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Blue Hand Gloves</Link></h2>
                            <div className="product-price">
                                <span>$150.00</span>
                                <del>$180.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ltn__product-item */}
                <div className="col-lg-3 col-md-4 col-sm-6 col-6">
                    <div className="ltn__product-item ltn__product-item-3 text-left">
                        <div className="product-img">
                            <Link to="/product-details"><img src="/img/product-2/6.png" alt="#" /></Link>
                            <div className="product-badge">
                                <ul>
                                    <li className="sale-badge">New</li>
                                </ul>
                            </div>
                            <div className="product-hover-action">
                                <ul>
                                    <li>
                                        <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                            <i className="far fa-eye"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                            <i className="fas fa-shopping-cart"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                            <i className="far fa-heart"></i></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="product-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Thermometer Gun</Link></h2>
                            <div className="product-price">
                                <span>$150.00</span>
                                <del>$180.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ltn__product-item */}
                <div className="col-lg-3 col-md-4 col-sm-6 col-6">
                    <div className="ltn__product-item ltn__product-item-3 text-left">
                        <div className="product-img">
                            <Link to="/product-details"><img src="/img/product-2/7.png" alt="#" /></Link>
                            <div className="product-badge">
                                <ul>
                                    <li className="sale-badge">New</li>
                                </ul>
                            </div>
                            <div className="product-hover-action">
                                <ul>
                                    <li>
                                        <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                            <i className="far fa-eye"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                            <i className="fas fa-shopping-cart"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                            <i className="far fa-heart"></i></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="product-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Cosmetic Containers</Link></h2>
                            <div className="product-price">
                                <span>$75.00</span>
                                <del>$92.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ltn__product-item */}
                <div className="col-lg-3 col-md-4 col-sm-6 col-6">
                    <div className="ltn__product-item ltn__product-item-3 text-left">
                        <div className="product-img">
                            <Link to="/product-details"><img src="/img/product-2/8.png" alt="#" /></Link>
                            <div className="product-badge">
                                <ul>
                                    <li className="sale-badge">New</li>
                                </ul>
                            </div>
                            <div className="product-hover-action">
                                <ul>
                                    <li>
                                        <Link to="#" title="Quick View" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                            <i className="far fa-eye"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                            <i className="fas fa-shopping-cart"></i>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                            <i className="far fa-heart"></i></Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="product-info">
                            <div className="product-ratting">
                                <ul>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                </ul>
                            </div>
                            <h2 className="product-title"><Link to="/product-details">Cosmetic Containers</Link></h2>
                            <div className="product-price">
                                <span>$78.00</span>
                                <del>$85.00</del>
                            </div>
                        </div>
                    </div>
                </div>
                {/*  */}
            </div>
        </div>
    </div>
    {/* PRODUCT AREA END */}

    {/* ABOUT US AREA START */}
    <div className="ltn__about-us-area bg-image pt-115 pb-110" data-bs-bg="img/bg/26.jpg">
        <div className="container">
            <div className="row">
                <div className="col-lg-6 align-self-center">
                    <div className="about-us-img-wrap about-img-left">
                        {/* <img src="/img/others/7.png" alt="About Us Image" /> */}
                    </div>
                </div>
                <div className="col-lg-6 align-self-center">
                    <div className="about-us-info-wrap">
                        <div className="section-title-area ltn__section-title-2--- mb-20">
                            <h6 className="section-subtitle section-subtitle-2--- ltn__secondary-color">N95 Facial Covering Mask</h6>
                            <h1 className="section-title">Grade A Safety Masks
                                For Sale. Haurry Up!</h1>
                            <p>Over 39,000 people work for us in more than 70 countries all over the
                                This breadth of global coverage, combined with specialist services</p>
                        </div>
                        <ul className="ltn__list-item-half clearfix">
                            <li>
                                <i className="flaticon-home-2"></i>
                                Activated Carbon
                            </li>
                            <li>
                                <i className="flaticon-mountain"></i>
                                Breathing Valve
                            </li>
                            <li>
                                <i className="flaticon-heart"></i>
                                6 Layer Filteration
                            </li>
                            <li>
                                <i className="flaticon-secure"></i>
                                Rewashes & Reusable
                            </li>
                        </ul>
                        <div className="btn-wrapper animated">
                            <Link to="/service" className="ltn__secondary-color text-uppercase text-decoration-underline">View Products</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* ABOUT US AREA END */}

    {/* BLOG AREA START (blog-3) */}
    <div className="ltn__blog-area pt-115 pb-70">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="section-title-area ltn__section-title-2--- text-center">
                        <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color d-none">News & Blogs</h6>
                        <h1 className="section-title">Leatest Blogs</h1>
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

    {/* FEATURE AREA START ( Feature - 3) */}
    <div className="ltn__feature-area section-bg-1 mt-90--- pt-30 pb-30 mt--65---">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="ltn__feature-item-box-wrap ltn__feature-item-box-wrap-2 ltn__border--- section-bg-1">
                        <div className="ltn__feature-item ltn__feature-item-8">
                            <div className="ltn__feature-icon">
                                <img src="/img/icons/svg/8-trolley.svg" alt="#" />
                            </div>
                            <div className="ltn__feature-info">
                                <h4>Free shipping</h4>
                                <p>On all orders over $49.00</p>
                            </div>
                        </div>
                        <div className="ltn__feature-item ltn__feature-item-8">
                            <div className="ltn__feature-icon">
                                <img src="/img/icons/svg/9-money.svg" alt="#" />
                            </div>
                            <div className="ltn__feature-info">
                                <h4>15 days returns</h4>
                                <p>Moneyback guarantee</p>
                            </div>
                        </div>
                        <div className="ltn__feature-item ltn__feature-item-8">
                            <div className="ltn__feature-icon">
                                <img src="/img/icons/svg/10-credit-card.svg" alt="#" />
                            </div>
                            <div className="ltn__feature-info">
                                <h4>Secure checkout</h4>
                                <p>Protected by Paypal</p>
                            </div>
                        </div>
                        <div className="ltn__feature-item ltn__feature-item-8">
                            <div className="ltn__feature-icon">
                                <img src="/img/icons/svg/11-gift-card.svg" alt="#" />
                            </div>
                            <div className="ltn__feature-info">
                                <h4>Offer & gift here</h4>
                                <p>On all orders over</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* FEATURE AREA END */}

    {/* CALL TO ACTION START (call-to-action-6) */}
    <div className="ltn__call-to-action-area call-to-action-6 before-bg-bottom d-none" data-bs-bg="img/1.jpg--">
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
    <footer className="ltn__footer-area  ">
        <div className="footer-top-area  section-bg-2 plr--5">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-xl-3 col-md-6 col-sm-6 col-12">
                        <div className="footer-widget footer-about-widget">
                            <div className="footer-logo">
                                <div className="site-logo">
                                    <img src="/img/logo-2.png" alt="Logo" />
                                </div>
                            </div>
                            <p>Lorem Ipsum is simply dummy text of the and typesetting industry. Lorem Ipsum is dummy text of the printing.</p>
                            <div className="footer-address">
                                <ul>
                                    <li>
                                        <div className="footer-address-icon">
                                            <i className="icon-placeholder"></i>
                                        </div>
                                        <div className="footer-address-info">
                                            <p>Brooklyn, New York, United States</p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="footer-address-icon">
                                            <i className="icon-call"></i>
                                        </div>
                                        <div className="footer-address-info">
                                            <p><a href="tel:+0123-456789">+0123-456789</a></p>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="footer-address-icon">
                                            <i className="icon-mail"></i>
                                        </div>
                                        <div className="footer-address-info">
                                            <p><a href="mailto:example@example.com">example@example.com</a></p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div className="ltn__social-media mt-20">
                                <ul>
                                    <li><Link to="#" title="Facebook"><i className="fab fa-facebook-f"></i></Link></li>
                                    <li><Link to="#" title="Twitter"><i className="fab fa-twitter"></i></Link></li>
                                    <li><Link to="#" title="Linkedin"><i className="fab fa-linkedin"></i></Link></li>
                                    <li><Link to="#" title="Youtube"><i className="fab fa-youtube"></i></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-2 col-md-6 col-sm-6 col-12">
                        <div className="footer-widget footer-menu-widget clearfix">
                            <h4 className="footer-title">Company</h4>
                            <div className="footer-menu">
                                <ul>
                                    <li><Link to="/about">About</Link></li>
                                    <li><Link to="/blog">Blog</Link></li>
                                    <li><Link to="/shop">All Products</Link></li>
                                    <li><Link to="/locations">Locations Map</Link></li>
                                    <li><Link to="/faq">FAQ</Link></li>
                                    <li><Link to="/contact">Contact us</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-2 col-md-6 col-sm-6 col-12">
                        <div className="footer-widget footer-menu-widget clearfix">
                            <h4 className="footer-title">Services</h4>
                            <div className="footer-menu">
                                <ul>
                                    <li><Link to="/order-tracking">Order tracking</Link></li>
                                    <li><Link to="/wishlist">Wish List</Link></li>
                                    <li><Link to="/login">Login</Link></li>
                                    <li><Link to="/account">My account</Link></li>
                                    <li><Link to="/about">Terms & Conditions</Link></li>
                                    <li><Link to="/about">Promotional Offers</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-2 col-md-6 col-sm-6 col-12">
                        <div className="footer-widget footer-menu-widget clearfix">
                            <h4 className="footer-title">Customer Care</h4>
                            <div className="footer-menu">
                                <ul>
                                    <li><Link to="/login">Login</Link></li>
                                    <li><Link to="/account">My account</Link></li>
                                    <li><Link to="/wishlist">Wish List</Link></li>
                                    <li><Link to="/order-tracking">Order tracking</Link></li>
                                    <li><Link to="/faq">FAQ</Link></li>
                                    <li><Link to="/contact">Contact us</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-3 col-md-6 col-sm-12 col-12">
                        <div className="footer-widget footer-newsletter-widget">
                            <h4 className="footer-title">Newsletter</h4>
                            <p>Subscribe to our weekly Newsletter and receive updates via email.</p>
                            <div className="footer-newsletter">
                                <form action="#">
                                    <input type="email" name="email" placeholder="Email*" />
                                    <div className="btn-wrapper">
                                        <button className="theme-btn-1 btn" type="submit"><i className="fas fa-location-arrow"></i></button>
                                    </div>
                                </form>
                            </div>
                            <h5 className="mt-30">We Accept</h5>
                            <img src="/img/icons/payment-4.png" alt="Payment Image" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="ltn__copyright-area ltn__copyright-2 section-bg-7  plr--5">
            <div className="container-fluid ltn__border-top-2">
                <div className="row">
                    <div className="col-md-6 col-12">
                        <div className="ltn__copyright-design clearfix">
                            <p>All Rights Reserved @ Company <span className="current-year"></span></p>
                        </div>
                    </div>
                    <div className="col-md-6 col-12 align-self-center">
                        <div className="ltn__copyright-menu text-end">
                            <ul>
                                <li><Link to="#">Terms & Conditions</Link></li>
                                <li><Link to="#">Claim</Link></li>
                                <li><Link to="#">Privacy & Policy</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </footer>
    {/* FOOTER AREA END */}

    {/* MODAL AREA START (Quick View Modal) */}
    <div className="ltn__modal-area ltn__quick-view-modal-area">
        <div className="modal fade" id="quick_view_modal" tabIndex="-1">
            <div className="modal-dialog modal-lg" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <button type="button" className="close" data-bs-dismiss="modal" aria-label="Close">
                            <span aria-hidden="true">&times;</span>
                            {/* <i className="fas fa-times"></i> */}
                        </button>
                    </div>
                    <div className="modal-body">
                         <div className="ltn__quick-view-modal-inner">
                             <div className="modal-product-item">
                                <div className="row">
                                    <div className="col-lg-6 col-12">
                                        <div className="modal-product-img">
                                            <img src="/img/product/4.png" alt="#" />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-12">
                                        <div className="modal-product-info">
                                            <div className="product-ratting">
                                                <ul>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                                    <li className="review-total"> <Link to="#"> ( 95 Reviews )</Link></li>
                                                </ul>
                                            </div>
                                            <h3>Digital Stethoscope</h3>
                                            <div className="product-price">
                                                <span>$149.00</span>
                                                <del>$165.00</del>
                                            </div>
                                            <div className="modal-product-meta ltn__product-details-menu-1">
                                                <ul>
                                                    <li>
                                                        <strong>Categories:</strong> 
                                                        <span>
                                                            <Link to="#">Parts</Link>
                                                            <Link to="#">Car</Link>
                                                            <Link to="#">Seat</Link>
                                                            <Link to="#">Cover</Link>
                                                        </span>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="ltn__product-details-menu-2">
                                                <ul>
                                                    <li>
                                                        <div className="cart-plus-minus">
                                                            <input type="text" defaultValue="02" name="qtybutton" className="cart-plus-minus-box" />
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <Link to="#" className="theme-btn-1 btn btn-effect-1" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">
                                                            <i className="fas fa-shopping-cart"></i>
                                                            <span>ADD TO CART</span>
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="ltn__product-details-menu-3">
                                                <ul>
                                                    <li>
                                                        <Link to="#" className="" title="Wishlist" data-bs-toggle="modal" data-bs-target="#liton_wishlist_modal">
                                                            <i className="far fa-heart"></i>
                                                            <span>Add to Wishlist</span>
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link to="#" className="" title="Compare" data-bs-toggle="modal" data-bs-target="#quick_view_modal">
                                                            <i className="fas fa-exchange-alt"></i>
                                                            <span>Compare</span>
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </div>
                                            <hr />
                                            <div className="ltn__social-media">
                                                <ul>
                                                    <li>Share:</li>
                                                    <li><Link to="#" title="Facebook"><i className="fab fa-facebook-f"></i></Link></li>
                                                    <li><Link to="#" title="Twitter"><i className="fab fa-twitter"></i></Link></li>
                                                    <li><Link to="#" title="Linkedin"><i className="fab fa-linkedin"></i></Link></li>
                                                    <li><Link to="#" title="Instagram"><i className="fab fa-instagram"></i></Link></li>
                                                    
                                                </ul>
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
    {/* MODAL AREA END */}

    {/* MODAL AREA START (Add To Cart Modal) */}
    <div className="ltn__modal-area ltn__add-to-cart-modal-area">
        <div className="modal fade" id="add_to_cart_modal" tabIndex="-1">
            <div className="modal-dialog modal-md" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <button type="button" className="close" data-bs-dismiss="modal" aria-label="Close">
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                    <div className="modal-body">
                         <div className="ltn__quick-view-modal-inner">
                             <div className="modal-product-item">
                                <div className="row">
                                    <div className="col-12">
                                        <div className="modal-product-img">
                                            <img src="/img/product/1.png" alt="#" />
                                        </div>
                                         <div className="modal-product-info">
                                            <h5><Link to="/product-details">Digital Stethoscope</Link></h5>
                                            <p className="added-cart"><i className="fa fa-check-circle"></i>  Successfully added to your Cart</p>
                                            <div className="btn-wrapper">
                                                <Link to="/cart" className="theme-btn-1 btn btn-effect-1">View Cart</Link>
                                                <Link to="/checkout" className="theme-btn-2 btn btn-effect-2">Checkout</Link>
                                            </div>
                                         </div>
                                         {/* additional-info */}
                                         <div className="additional-info d-none">
                                            <p>We want to give you <b>10% discount</b> for your first order, <br />  Use discount code at checkout</p>
                                            <div className="payment-method">
                                                <img src="/img/icons/payment.png" alt="#" />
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
    {/* MODAL AREA END */}

    {/* MODAL AREA START (Wishlist Modal) */}
    <div className="ltn__modal-area ltn__add-to-cart-modal-area">
        <div className="modal fade" id="liton_wishlist_modal" tabIndex="-1">
            <div className="modal-dialog modal-md" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <button type="button" className="close" data-bs-dismiss="modal" aria-label="Close">
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                    <div className="modal-body">
                         <div className="ltn__quick-view-modal-inner">
                             <div className="modal-product-item">
                                <div className="row">
                                    <div className="col-12">
                                        <div className="modal-product-img">
                                            <img src="/img/product/7.png" alt="#" />
                                        </div>
                                         <div className="modal-product-info">
                                            <h5><Link to="/product-details">Digital Stethoscope</Link></h5>
                                            <p className="added-cart"><i className="fa fa-check-circle"></i>  Successfully added to your Wishlist</p>
                                            <div className="btn-wrapper">
                                                <Link to="/wishlist" className="theme-btn-1 btn btn-effect-1">View Wishlist</Link>
                                            </div>
                                         </div>
                                         {/* additional-info */}
                                         <div className="additional-info d-none">
                                            <p>We want to give you <b>10% discount</b> for your first order, <br />  Use discount code at checkout</p>
                                            <div className="payment-method">
                                                <img src="/img/icons/payment.png" alt="#" />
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
    {/* MODAL AREA END */}

</div>
{/* Body main wrapper end */}

    {/* preloader area start */}
    <div className="preloader d-none" id="preloader">
        <div className="preloader-inner">
            <div className="spinner">
                <div className="dot1"></div>
                <div className="dot2"></div>
            </div>
        </div>
    </div>
    {/* preloader area end */}

    {/* All JS Plugins */}
    
    {/* Main JS */}
    
  

        </>
    );
}
