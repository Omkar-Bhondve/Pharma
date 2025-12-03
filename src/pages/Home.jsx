import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Slider from "../components/sections/Slider";
import SubCategorySlider from "../components/sections/SubCategorySlider";
import HealthConcernSlider from "../components/sections/HealthConcernSlider";
import HealthCheckup from "../components/sections/HealthCheckup";
import SliderOne from "../components/sections/SliderOne";
import CategoryArea from "../components/sections/CategoryArea";
// import Banner from "./Banner";
export default function Home() {
  useEffect(() => {
    const event = new Event("page-loaded");
    window.dispatchEvent(event);
  }, []);

  return (
    <>
      <div className="body-wrapper">
        {/* <SliderOne /> */}

        <CategoryArea />

        <SubCategorySlider catagory="Shop by health concerns " />

        <HealthCheckup
          catagory="Full body health checkups
"
        />

        <Slider category="Featured Products" />

        <Slider category="Top Rated Products" />

        <SubCategorySlider category="Sub Category" />

        <Slider category="Best Selling Products" />

        <HealthCheckup
          catagory="Popular Health Checkup Plans
"
        />

        <Slider category="Health Packages" />

        <HealthConcernSlider category="Health Concern" />

        <Slider category="Customer Favorites" />

        {/* PRODUCT AREA START (product-item-3) */}

      

        <SubCategorySlider category="Health Related Products " />

        <Slider category="Popular Products" />

        <Slider category="New Arrivals" />

        <HealthConcernSlider category="Featured Brands" />

        <Slider category="Shop by Disease" />

        {/* FEATURE AREA START ( Feature - 3) */}
        <div className="ltn__feature-area section-bg-1 pt-30 mb-50 pb-30">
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
      </div>
    </>
  );
}
