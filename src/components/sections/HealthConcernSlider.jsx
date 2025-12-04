import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

export default function HealthConcernSlider({ category }) {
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

  // Dummy health concern data (using available images as placeholders for "humans with health issues")
  const healthConcerns = [
    { id: 1, image: "/img/blog/1.jpg" },
    { id: 2, image: "/img/blog/2.jpg" },
    { id: 3, image: "/img/blog/3.jpg" },
    { id: 4, image: "/img/blog/4.jpg" },
    { id: 5, image: "/img/blog/5.jpg" },
    { id: 6, image: "/img/team/1.jpg" },
    { id: 7, image: "/img/team/2.jpg" },
    { id: 8, image: "/img/team/3.jpg" },
  ];

  return (
    <div className="ltn__product-slider-area ltn__product-gutter pb-30">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-title-area ltn__section-title-2--- text-left">
              <h1 className="section-title fs-3">{category}</h1>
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
            <i className="fas fa-chevron-left fs-5"></i>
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
            <i className="fas fa-chevron-right fs-5"></i>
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
            {healthConcerns.map((item) => (
              <SwiperSlide key={item.id} style={{ width: "auto" }}>
                <div
                  className="ltn__category-item text-center"
                  style={{
                    width: "150px",
                    height: "150px",
                    background: "#fff",
                    // borderRadius: "50%", // Making it circular as it often looks better for "people" or "concerns" icons, but user just said 150x150. I'll keep it square or rounded. Let's do rounded-circle for "human" look or just standard. User said "picture of human".
                    // User didn't specify shape, but often these are circular. However, strict 150x150 usually implies the container.
                    // I will stick to a clean square with border radius.
                    borderRadius: "12px",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                    padding: "0", // No padding to let image fill if needed, or small padding.
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow =
                      "0 8px 20px rgba(0,0,0,0.1)";
                    e.currentTarget.style.transform = "translateY(-5px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow =
                      "0 4px 10px rgba(0,0,0,0.05)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <Link
                    to="/shop"
                    className="w-100 h-100 d-flex align-items-center justify-content-center"
                  >
                    <img
                      src={item.image}
                      alt="Health Concern"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover", // Cover to fill the 150x150 box
                      }}
                    />
                  </Link>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
