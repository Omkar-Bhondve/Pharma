import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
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
                        <h1 className="page-title">404 Page</h1>
                        <div className="ltn__breadcrumb-list">
                            <ul>
                                <li><Link to="/"><span className="ltn__secondary-color"><i className="fas fa-home"></i></span> Home</Link></li>
                                <li>404</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* BREADCRUMB AREA END */}

    {/* 404 area start */}
    <div className="ltn__404-area ltn__404-area-1 mb-120">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="error-404-inner text-center">
                        <div className="error-img mb-30">
                            <img src="/img/others/error-1.png" alt="#" />
                        </div>
                        <h1 className="error-404-title d-none">404</h1>
                        <h2>Page Not Found!</h2>
                        {/* <h3>Oops! Looks like something going rong</h3> */}
                        <p>Oops! The page you are looking for does not exist. It might have been moved or deleted.</p>
                        <div className="btn-wrapper">
                            <Link to="/" className="btn btn-transparent"><i className="fas fa-long-arrow-alt-left"></i> BACK TO HOME</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* 404 area end */}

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
