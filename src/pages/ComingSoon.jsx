import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function ComingSoon() {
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

    {/* 404 area start */}
    <div className="ltn__coming-soon-area section-bg-2 text-color-white bg-overlay-theme-black-90 bg-image" data-bs-bg="img/bg/15.jpg">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="coming-soon-inner">
                        <div className="section-title-area ltn__section-title-2">
                            <h6 className="section-subtitle ltn__secondary-color">Welcome to you</h6>
                            <h1 className="section-title white-color">We Are Coming Soon</h1>
                            <h5 className="ltn__secondary-color">December 26, 2021</h5>
                        </div>
                        <div className="ltn__countdown mb-20" data-countdown="2021/12/26"></div>

                        <div className="ltn__newsletter-inner mt-50">
                            <h3>Notify me when we launch</h3>
                            <form action="#" className="ltn__form-box">
                                <input type="email" name="email" placeholder="Your E-mail..." />
                                <button type="submit" className="btn theme-btn-1 btn-effect-1">SUBMIT</button>
                            </form>
                        </div>
                        <div className="btn-wrapper mt-50">
                            <Link to="/contact" className="btn theme-btn-2 btn-effect-2 text-uppercase">Contact Us</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* 404 area end */}

</div>
{/* Body main wrapper end */}


    {/* All JS Plugins */}
    
    {/* Main JS */}
    
  

        </>
    );
}
