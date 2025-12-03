import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Cart() {
    useEffect(() => {
        const event = new Event('page-loaded');
        window.dispatchEvent(event);
    }, []);

    return (
        <>

   
<div className="body-wrapper">

   

    {/* SHOPING CART AREA START */}
    <div className="liton__shoping-cart-area mt-40 mb-120">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="shoping-cart-inner">
                        <div className="shoping-cart-table table-responsive">
                            <table className="table">
                                {/* <thead>
                                    <th className="cart-product-remove">Remove</th>
                                    <th className="cart-product-image">Image</th>
                                    <th className="cart-product-info">Product</th>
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
                                        <td className="cart-product-price">$149.00</td>
                                        <td className="cart-product-quantity">
                                            <div className="cart-plus-minus">
                                                <input type="text" defaultValue="02" name="qtybutton" className="cart-plus-minus-box" />
                                            </div>
                                        </td>
                                        <td className="cart-product-subtotal">$298.00</td>
                                    </tr>
                                    <tr>
                                        <td className="cart-product-remove">x</td>
                                        <td className="cart-product-image">
                                            <Link to="/product-details"><img src="/img/product/2.png" alt="#" /></Link>
                                        </td>
                                        <td className="cart-product-info">
                                            <h4><Link to="/product-details">Cosmetic Containers</Link></h4>
                                        </td>
                                        <td className="cart-product-price">$85.00</td>
                                        <td className="cart-product-quantity">
                                            <div className="cart-plus-minus">
                                                <input type="text" defaultValue="02" name="qtybutton" className="cart-plus-minus-box" />
                                            </div>
                                        </td>
                                        <td className="cart-product-subtotal">$170.00</td>
                                    </tr>
                                    <tr>
                                        <td className="cart-product-remove">x</td>
                                        <td className="cart-product-image">
                                            <Link to="/product-details"><img src="/img/product/3.png" alt="#" /></Link>
                                        </td>
                                        <td className="cart-product-info">
                                            <h4><Link to="/product-details">Antiseptic Spray</Link></h4>
                                        </td>
                                        <td className="cart-product-price">$75.00</td>
                                        <td className="cart-product-quantity">
                                            <div className="cart-plus-minus">
                                                <input type="text" defaultValue="02" name="qtybutton" className="cart-plus-minus-box" />
                                            </div>
                                        </td>
                                        <td className="cart-product-subtotal">$150.00</td>
                                    </tr>
                                    <tr className="cart-coupon-row">
                                        <td colSpan="6">
                                            <div className="cart-coupon">
                                                <input type="text" name="cart-coupon" placeholder="Coupon code" />
                                                <button type="submit" className="btn theme-btn-2 btn-effect-2">Apply Coupon</button>
                                            </div>
                                        </td>
                                        <td>
                                            <button type="submit" className="btn theme-btn-2 btn-effect-2-- disabled">Update Cart</button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div className="shoping-cart-total mt-50">
                            <h4>Cart Totals</h4>
                            <table className="table">
                                <tbody>
                                    <tr>
                                        <td>Cart Subtotal</td>
                                        <td>$618.00</td>
                                    </tr>
                                    <tr>
                                        <td>Shipping and Handing</td>
                                        <td>$15.00</td>
                                    </tr>
                                    <tr>
                                        <td>Vat</td>
                                        <td>$00.00</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Order Total</strong></td>
                                        <td><strong>$633.00</strong></td>
                                    </tr>
                                </tbody>
                            </table>
                            <div className="btn-wrapper text-right">
                                <Link to="/checkout" className="theme-btn-1 btn btn-effect-1">Proceed to checkout</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* SHOPING CART AREA END */}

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
