import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

export default function SubCategorySlider({ catagory }) {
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

  // Dummy subcategory data
  const subCategories = [
    { id: 1, name: "Antiseptic", image: "/img/product/1.png" },
    { id: 2, name: "Stethoscope", image: "/img/product/2.png" },
    { id: 3, name: "Containers", image: "/img/product/3.png" },
    { id: 4, name: "Thermometer", image: "/img/product/4.png" },
    { id: 5, name: "Gloves", image: "/img/product/5.png" },
    { id: 6, name: "Masks", image: "/img/product/6.png" },
    { id: 7, name: "Monitors", image: "/img/product/7.png" },
    { id: 8, name: "First Aid", image: "/img/product/8.png" },
    { id: 9, name: "Sanitizer", image: "/img/product/9.png" },
    { id: 10, name: "Scissors", image: "/img/product/10.png" },
  ];

  return (
    <div className="ltn__product-slider-area ltn__product-gutter pb-30">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-title-area ltn__section-title-2--- text-left">
              <h1 className="section-title fs-3">{catagory}</h1>
            </div>
          </div>
        </div>
        <div className="row position-relative">
          {/* Custom Navigation Buttons */}
          <button
            ref={prevRef}
            className="position-absolute top-50 start-0 translate-middle-y bg-white text-secondary rounded-circle d-flex align-items-center justify-content-center shadow-lg border-0"
            style={{
              width: "50px",
              height: "50px",
              left: "-25px",
              zIndex: 10,
              transition: "all 0.3s ease",
            }}
            aria-label="Previous"
          >
            <i className="fas fa-chevron-left fs-8"></i>
          </button>

          <button
            ref={nextRef}
            className="position-absolute top-50 end-0 translate-middle-y bg-white text-secondary rounded-circle d-flex align-items-center justify-content-center shadow-lg border-0"
            style={{
              width: "50px",
              height: "50px",
              right: "-25px",
              zIndex: 10,
              transition: "all 0.3s ease",
            }}
            aria-label="Next"
          >
            <i className="fas fa-chevron-right fs-8 "></i>
          </button>

          {/* Swiper Slider */}
          <Swiper
            slidesPerView={"auto"}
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
            onSwiper={setSwiperInstance}
            className="w-100"
          >
            {subCategories.map((item) => (
              <SwiperSlide key={item.id} style={{ width: "auto" }}>
                <div
                  className="category-card"
                  style={{
                    width: "170px",
                    background: "#ffffff",
                    borderRadius: "16px",
                    padding: "14px",
                    border: "1px solid rgba(10,154,115,0.06)",
                    boxShadow: "0 10px 30px rgba(10,154,115,0.06)",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "10px",
                    transition:
                      "transform 0.35s cubic-bezier(.2,.8,.2,1), box-shadow 0.35s",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                    e.currentTarget.style.boxShadow =
                      "0 20px 40px rgba(10,154,115,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 10px 30px rgba(10,154,115,0.06)";
                  }}
                >
                  <div
                    className="img-box"
                    style={{
                      width: "84px",
                      height: "84px",
                      borderRadius: "50%",
                      background:
                        "linear-gradient(180deg, rgba(10,154,115,0.08), rgba(10,154,115,0.02))",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                    }}
                  >
                    <Link
                      to="/shop"
                      style={{ display: "block", width: "60%", height: "60%" }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                        }}
                      />
                    </Link>
                  </div>

                  <h6
                    className="title"
                    style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      margin: 0,
                      color: "#071C1F",
                      letterSpacing: "0.2px",
                    }}
                  >
                    <Link
                      to="/shop"
                      style={{
                        color: "#071C1F",
                        textDecoration: "none",
                        display: "inline-block",
                        padding: "4px 8px",
                      }}
                    >
                      {item.name}
                    </Link>
                  </h6>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
