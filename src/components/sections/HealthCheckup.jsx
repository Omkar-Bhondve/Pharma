import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

export default function HealthCheckup({catagory}) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [swiperInstance, setSwiperInstance] = useState(null);

  useEffect(() => {
    if (swiperInstance && prevRef.current && nextRef.current) {
      swiperInstance.params.navigation.prevEl = prevRef.current;
      swiperInstance.params.navigation.nextEl = nextRef.current;
      swiperInstance.navigation.init();
      swiperInstance.navigation.update();
    }
  }, [swiperInstance]);

  const tiers = [
    {
      id: 1,
      name: "Gold Plan",
      fee: "₹2,999",
    },
    {
      id: 2,
      name: "Silver Plan",
      fee: "₹1,999",
    },
    {
      id: 3,
      name: "Bronze Plan",
      fee: "₹999",
    },
    {
      id: 4,
      name: "Gold Plan",
      fee: "₹2,999",
    },
    {
      id: 5,
      name: "Silver Plan",
      fee: "₹1,999",
    },
  ];

  return (
    <div className="ltn__product-slider-area ltn__product-gutter pb-30">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-title-area ltn__section-title-2---- text-left">
              <h1 className="section-title fs-3">{catagory}</h1>
            </div>
          </div>
        </div>
        <div className="row position-relative">
          {/* Custom Navigation Buttons */}
          <div
            className="swiper-button-prev"
            ref={prevRef}
            style={{
              position: "absolute",
              left: "-50px",
              top: "60%",
              transform: "translateY(-50%)",
              zIndex: 10,
              cursor: "pointer",
              color: "#071C1F",
              backgroundColor: "#fff",
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#0A9A73";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#fff";
              e.currentTarget.style.color = "#071C1F";
            }}
          >
            <i className="fas fa-arrow-left"></i>
          </div>
          <div
            className="swiper-button-next"
            ref={nextRef}
            style={{
              position: "absolute",
              right: "-50px",
              top: "60%",
              transform: "translateY(-50%)",
              zIndex: 10,
              cursor: "pointer",
              color: "#071C1F",
              backgroundColor: "#fff",
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#0A9A73";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#fff";
              e.currentTarget.style.color = "#071C1F";
            }}
          >
            <i className="fas fa-arrow-right"></i>
          </div>

          <Swiper
            slidesPerView={4}
            spaceBetween={30}
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              576: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 25,
              },
              992: {
                slidesPerView: 4,
                spaceBetween: 30,
              },
            }}
            onSwiper={setSwiperInstance}
            className="w-100"
          >
            {tiers.map((tier) => (
              <SwiperSlide key={tier.id}>
                <Link to={`/shop`}>
                <div
                  className="health-checkup-item text-center"
                  style={{
                    width: "270px",
                    height: "110px",
                    background: "#fff",
                    border: "1px solid #e0e0e0",
                    borderRadius: "12px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                    margin: "0 auto",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.boxShadow =
                      "0 6px 16px rgba(0,0,0,0.12)";
                    e.currentTarget.style.borderColor = "#0A9A73";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 2px 8px rgba(0,0,0,0.08)";
                    e.currentTarget.style.borderColor = "#e0e0e0";
                  }}
                >
                  <h3
                    style={{
                      fontSize: "18px",
                      fontWeight: "700",
                      color: "#071C1F",
                      marginBottom: "8px",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {tier.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#0A9A73",
                      marginBottom: "0",
                    }}
                  >
                    {tier.fee}
                  </p>
                </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
