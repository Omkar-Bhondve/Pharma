import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Wishlist() {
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
                        <h1 className="page-title">Wishlist</h1>
                        <div className="ltn__breadcrumb-list">
                            <ul>
                                <li><Link to="/"><span className="ltn__secondary-color"><i className="fas fa-home"></i></span> Home</Link></li>
                                <li>Wishlist</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* BREADCRUMB AREA END */}

    {/* WISHLIST AREA START */}
    <div className="liton__wishlist-area mb-105">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="shoping-cart-inner">
                        <div className="shoping-cart-table table-responsive">
                            <table className="table">
                                {/* <thead>
                                    <th className="cart-product-remove">X</th>
                                    <th className="cart-product-image">Image</th>
                                    <th className="cart-product-info">Title</th>
                                    <th className="cart-product-price">Price</th>
                                    <th className="cart-product-quantity">Quantity</th>
                                    <th className="cart-product-subtotal">Subtotal</th>
                                </thead> */}
                                <tbody>
                                    <tr>
                                        <td className="cart-product-remove">x</td>
                                        <td className="cart-product-image">
                                            <Link to="/product-details"><img src="/img/product/1.png" alt="#" /></Link>
                                        </td>
                                        <td className="cart-product-info">
                                            <h4><Link to="/product-details">Digital Stethoscope</Link></h4>
                                        </td>
                                        <td className="cart-product-price">$85.00</td>
                                        <td className="cart-product-stock">In Stock</td>
                                        <td className="cart-product-add-cart">
                                            <Link className="submit-button-1" to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">Add to Cart</Link>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="cart-product-remove">x</td>
                                        <td className="cart-product-image">
                                            <Link to="/product-details"><img src="/img/product/2.png" alt="#" /></Link>
                                        </td>
                                        <td className="cart-product-info">
                                            <h4><Link to="/product-details">Thermometer Gun</Link></h4>
                                        </td>
                                        <td className="cart-product-price">$89.00</td>
                                        <td className="cart-product-stock">In Stock</td>
                                        <td className="cart-product-add-cart">
                                            <Link className="submit-button-1" to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">Add to Cart</Link>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="cart-product-remove">x</td>
                                        <td className="cart-product-image">
                                            <Link to="/product-details"><img src="/img/product/4.png" alt="#" /></Link>
                                        </td>
                                        <td className="cart-product-info">
                                            <h4><Link to="/product-details">Tail Light Lens</Link></h4>
                                        </td>
                                        <td className="cart-product-price">$149.00</td>
                                        <td className="cart-product-stock">In Stock</td>
                                        <td className="cart-product-add-cart">
                                            <Link className="submit-button-1" to="#" title="Add to Cart" data-bs-toggle="modal" data-bs-target="#add_to_cart_modal">Add to Cart</Link>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* WISHLIST AREA START */}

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
    {/* </div> */}


    {/* All JS Plugins */}
    
    {/* Main JS */}
    
  

        </>
    );
}
