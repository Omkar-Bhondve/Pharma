import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Locations() {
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
    <div className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image mb-0"  data-bs-bg="img/bg/14.jpg">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="ltn__breadcrumb-inner">
                        <h1 className="page-title">Google Map Locations</h1>
                        <div className="ltn__breadcrumb-list">
                            <ul>
                                <li><Link to="/"><span className="ltn__secondary-color"><i className="fas fa-home"></i></span> Home</Link></li>
                                <li>Locations</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* BREADCRUMB AREA END */}

    {/* GOOGLE MAP LOCATIONS AREA START */}
    <div className="ltn__google-map-locations-area">
        <div id="gmap"></div>
    </div>
    {/* GOOGLE MAP LOCATIONS AREA END */}

    {/* GOOGLE MAP LOCATIONS LIST AREA START */}
    <div className="ltn__google-map-locations-list-area mt-115 mb-70">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="ltn__location-search mb-100">
                        <div className="section-title-area ltn__section-title-2 ">
                            <h1 className="section-title">Find your nearby location<span>.</span></h1>
                        </div>
                        <form action="#" className="clearfix">
                            <h3>Your State</h3>
                            <div className="input-item">
                                <select className="nice-select">
                                    <option>Make A Selection</option>
                                    <option>New York</option>
                                    <option>South Carolina</option>
                                    <option>Florida</option>
                                    <option>Rhode Island</option>
                                    <option>Melbourne</option>
                                    <option>Sydney</option>
                                    <option>Cairns</option>
                                </select>
                            </div>
                        </form>
                    </div>
                </div>
                <div className="col-lg-12">
                    <div className="ltn__state-location">
                        <h2 className="ltn__state-location-title">Alabama</h2>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="ltn__map-item">
                        <h3 className="ltn__location-name">Boston, New York</h3>
                        <h5 className="ltn__location-single-info"><i className="fas fa-map-marked-alt"></i>5816 S. Coulter Street Amarillo, <br /> TX 79119</h5>
                        <h4 className="ltn__location-single-info"><i className="fas fa-phone-volume"></i>0123456789</h4>
                        <div className="btn-wrapper">
                            <Link to="/appointment" className="btn btn-transparent btn-border btn-effect-4"><i className="fas fa-location-arrow"></i> Get An Appointment</Link>
                            <Link to="#" className="btn btn-transparent btn-border btn-effect-3"><i className="fas fa-globe"></i> View Website</Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="ltn__map-item">
                        <h3 className="ltn__location-name">Boston, New York</h3>
                        <h5 className="ltn__location-single-info"><i className="fas fa-map-marked-alt"></i>5816 S. Coulter Street Amarillo, <br /> TX 79119</h5>
                        <h4 className="ltn__location-single-info"><i className="fas fa-phone-volume"></i>0123456789</h4>
                        <div className="btn-wrapper">
                            <Link to="/appointment" className="btn btn-transparent btn-border btn-effect-4"><i className="fas fa-location-arrow"></i> Get An Appointment</Link>
                            <Link to="#" className="btn btn-transparent btn-border btn-effect-3"><i className="fas fa-globe"></i> View Website</Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="ltn__map-item">
                        <h3 className="ltn__location-name">Boston, New York</h3>
                        <h5 className="ltn__location-single-info"><i className="fas fa-map-marked-alt"></i>5816 S. Coulter Street Amarillo, <br /> TX 79119</h5>
                        <h4 className="ltn__location-single-info"><i className="fas fa-phone-volume"></i>0123456789</h4>
                        <div className="btn-wrapper">
                            <Link to="/appointment" className="btn btn-transparent btn-border btn-effect-4"><i className="fas fa-location-arrow"></i> Get An Appointment</Link>
                            <Link to="#" className="btn btn-transparent btn-border btn-effect-3"><i className="fas fa-globe"></i> View Website</Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="ltn__map-item">
                        <h3 className="ltn__location-name">Boston, New York</h3>
                        <h5 className="ltn__location-single-info"><i className="fas fa-map-marked-alt"></i>5816 S. Coulter Street Amarillo, <br /> TX 79119</h5>
                        <h4 className="ltn__location-single-info"><i className="fas fa-phone-volume"></i>0123456789</h4>
                        <div className="btn-wrapper">
                            <Link to="/appointment" className="btn btn-transparent btn-border btn-effect-4"><i className="fas fa-location-arrow"></i> Get An Appointment</Link>
                            <Link to="#" className="btn btn-transparent btn-border btn-effect-3"><i className="fas fa-globe"></i> View Website</Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="ltn__map-item">
                        <h3 className="ltn__location-name">Boston, New York</h3>
                        <h5 className="ltn__location-single-info"><i className="fas fa-map-marked-alt"></i>5816 S. Coulter Street Amarillo, <br /> TX 79119</h5>
                        <h4 className="ltn__location-single-info"><i className="fas fa-phone-volume"></i>0123456789</h4>
                        <div className="btn-wrapper">
                            <Link to="/appointment" className="btn btn-transparent btn-border btn-effect-4"><i className="fas fa-location-arrow"></i> Get An Appointment</Link>
                            <Link to="#" className="btn btn-transparent btn-border btn-effect-3"><i className="fas fa-globe"></i> View Website</Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="ltn__map-item">
                        <h3 className="ltn__location-name">Boston, New York</h3>
                        <h5 className="ltn__location-single-info"><i className="fas fa-map-marked-alt"></i>5816 S. Coulter Street Amarillo, <br /> TX 79119</h5>
                        <h4 className="ltn__location-single-info"><i className="fas fa-phone-volume"></i>0123456789</h4>
                        <div className="btn-wrapper">
                            <Link to="/appointment" className="btn btn-transparent btn-border btn-effect-4"><i className="fas fa-location-arrow"></i> Get An Appointment</Link>
                            <Link to="#" className="btn btn-transparent btn-border btn-effect-3"><i className="fas fa-globe"></i> View Website</Link>
                        </div>
                    </div>
                </div>
                
                <div className="col-lg-12">
                    <div className="ltn__state-location">
                        <h2 className="ltn__state-location-title">Boston</h2>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="ltn__map-item">
                        <h3 className="ltn__location-name">Boston, New York</h3>
                        <h5 className="ltn__location-single-info"><i className="fas fa-map-marked-alt"></i>5816 S. Coulter Street Amarillo, <br /> TX 79119</h5>
                        <h4 className="ltn__location-single-info"><i className="fas fa-phone-volume"></i>0123456789</h4>
                        <div className="btn-wrapper">
                            <Link to="/appointment" className="btn btn-transparent btn-border btn-effect-4"><i className="fas fa-location-arrow"></i> Get An Appointment</Link>
                            <Link to="#" className="btn btn-transparent btn-border btn-effect-3"><i className="fas fa-globe"></i> View Website</Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="ltn__map-item">
                        <h3 className="ltn__location-name">Boston, New York</h3>
                        <h5 className="ltn__location-single-info"><i className="fas fa-map-marked-alt"></i>5816 S. Coulter Street Amarillo, <br /> TX 79119</h5>
                        <h4 className="ltn__location-single-info"><i className="fas fa-phone-volume"></i>0123456789</h4>
                        <div className="btn-wrapper">
                            <Link to="/appointment" className="btn btn-transparent btn-border btn-effect-4"><i className="fas fa-location-arrow"></i> Get An Appointment</Link>
                            <Link to="#" className="btn btn-transparent btn-border btn-effect-3"><i className="fas fa-globe"></i> View Website</Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="ltn__map-item">
                        <h3 className="ltn__location-name">Boston, New York</h3>
                        <h5 className="ltn__location-single-info"><i className="fas fa-map-marked-alt"></i>5816 S. Coulter Street Amarillo, <br /> TX 79119</h5>
                        <h4 className="ltn__location-single-info"><i className="fas fa-phone-volume"></i>0123456789</h4>
                        <div className="btn-wrapper">
                            <Link to="/appointment" className="btn btn-transparent btn-border btn-effect-4"><i className="fas fa-location-arrow"></i> Get An Appointment</Link>
                            <Link to="#" className="btn btn-transparent btn-border btn-effect-3"><i className="fas fa-globe"></i> View Website</Link>
                        </div>
                    </div>
                </div>

                <div className="col-lg-12">
                    <div className="ltn__state-location">
                        <h2 className="ltn__state-location-title">New York</h2>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="ltn__map-item">
                        <h3 className="ltn__location-name">Boston, New York</h3>
                        <h5 className="ltn__location-single-info"><i className="fas fa-map-marked-alt"></i>5816 S. Coulter Street Amarillo, <br /> TX 79119</h5>
                        <h4 className="ltn__location-single-info"><i className="fas fa-phone-volume"></i>0123456789</h4>
                        <div className="btn-wrapper">
                            <Link to="/appointment" className="btn btn-transparent btn-border btn-effect-4"><i className="fas fa-location-arrow"></i> Get An Appointment</Link>
                            <Link to="#" className="btn btn-transparent btn-border btn-effect-3"><i className="fas fa-globe"></i> View Website</Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="ltn__map-item">
                        <h3 className="ltn__location-name">Boston, New York</h3>
                        <h5 className="ltn__location-single-info"><i className="fas fa-map-marked-alt"></i>5816 S. Coulter Street Amarillo, <br /> TX 79119</h5>
                        <h4 className="ltn__location-single-info"><i className="fas fa-phone-volume"></i>0123456789</h4>
                        <div className="btn-wrapper">
                            <Link to="/appointment" className="btn btn-transparent btn-border btn-effect-4"><i className="fas fa-location-arrow"></i> Get An Appointment</Link>
                            <Link to="#" className="btn btn-transparent btn-border btn-effect-3"><i className="fas fa-globe"></i> View Website</Link>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <div className="ltn__map-item">
                        <h3 className="ltn__location-name">Boston, New York</h3>
                        <h5 className="ltn__location-single-info"><i className="fas fa-map-marked-alt"></i>5816 S. Coulter Street Amarillo, <br /> TX 79119</h5>
                        <h4 className="ltn__location-single-info"><i className="fas fa-phone-volume"></i>0123456789</h4>
                        <div className="btn-wrapper">
                            <Link to="/appointment" className="btn btn-transparent btn-border btn-effect-4"><i className="fas fa-location-arrow"></i> Get An Appointment</Link>
                            <Link to="#" className="btn btn-transparent btn-border btn-effect-3"><i className="fas fa-globe"></i> View Website</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* GOOGLE MAP LOCATIONS LIST AREA END */}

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
    
    {/* Maplace-active */}
    
    {/* Google Map js */}
    

    {/* Main JS */}
    
  

        </>
    );
}
