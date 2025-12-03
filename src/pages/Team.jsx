import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Team() {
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
                        <h1 className="page-title">Our Team</h1>
                        <div className="ltn__breadcrumb-list">
                            <ul>
                                <li><Link to="/"><span className="ltn__secondary-color"><i className="fas fa-home"></i></span> Home</Link></li>
                                <li>Team</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* BREADCRUMB AREA END */}

    {/* TEAM AREA START (Team - 3) */}
    <div className="ltn__team-area pt-110--- pb-90">
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-lg-4 col-sm-6">
                    <div className="ltn__team-item ltn__team-item-3---">
                        <div className="team-img">
                            <img src="/img/team/4.jpg" alt="Image" />
                        </div>
                        <div className="team-info">
                            <h4><Link to="/team-details">Rosalina D. William</Link></h4>
                            <h6 className="ltn__secondary-color">Scientist</h6>
                            <div className="ltn__social-media">
                                <ul>
                                    <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                    <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                    <li><Link to="#"><i className="fab fa-linkedin"></i></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-sm-6">
                    <div className="ltn__team-item ltn__team-item-3---">
                        <div className="team-img">
                            <img src="/img/team/2.jpg" alt="Image" />
                        </div>
                        <div className="team-info">
                            <h4><Link to="/team-details">Kelian Anderson</Link></h4>
                            <h6 className="ltn__secondary-color">Dentist</h6>
                            <div className="ltn__social-media">
                                <ul>
                                    <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                    <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                    <li><Link to="#"><i className="fab fa-linkedin"></i></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-sm-6">
                    <div className="ltn__team-item ltn__team-item-3---">
                        <div className="team-img">
                            <img src="/img/team/3.jpg" alt="Image" />
                        </div>
                        <div className="team-info">
                            <h4><Link to="/team-details">Miranda H. Halim</Link></h4>
                            <h6 className="ltn__secondary-color">Caardiologist</h6>
                            <div className="ltn__social-media">
                                <ul>
                                    <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                    <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                    <li><Link to="#"><i className="fab fa-linkedin"></i></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-sm-6">
                    <div className="ltn__team-item ltn__team-item-3---">
                        <div className="team-img">
                            <img src="/img/team/1.jpg" alt="Image" />
                        </div>
                        <div className="team-info">
                            <h4><Link to="/team-details">Damble D. Browni.</Link></h4>
                            <h6 className="ltn__secondary-color">Assistant</h6>
                            <div className="ltn__social-media">
                                <ul>
                                    <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                    <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                    <li><Link to="#"><i className="fab fa-linkedin"></i></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-sm-6">
                    <div className="ltn__team-item ltn__team-item-3---">
                        <div className="team-img">
                            <img src="/img/team/5.jpg" alt="Image" />
                        </div>
                        <div className="team-info">
                            <h4><Link to="/team-details">Aiden Benjamin</Link></h4>
                            <h6 className="ltn__secondary-color">Scientist</h6>
                            <div className="ltn__social-media">
                                <ul>
                                    <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                    <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                    <li><Link to="#"><i className="fab fa-linkedin"></i></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-sm-6">
                    <div className="ltn__team-item ltn__team-item-3---">
                        <div className="team-img">
                            <img src="/img/team/6.jpg" alt="Image" />
                        </div>
                        <div className="team-info">
                            <h4><Link to="/team-details">James Carter</Link></h4>
                            <h6 className="ltn__secondary-color">Dentist</h6>
                            <div className="ltn__social-media">
                                <ul>
                                    <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                    <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                    <li><Link to="#"><i className="fab fa-linkedin"></i></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* TEAM AREA END */}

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
