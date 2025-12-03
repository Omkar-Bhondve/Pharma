import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

export default function Slider({ category }) {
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

  // Local product data
  const [products] = useState([
    {
      id: 1,
      name: "Antiseptic Spray",
      price: 65,
      image: "/img/product/1.png",
      deliveryTime: "10 mins",
      size: "100ml",
    },
    {
      id: 2,
      name: "Digital Stethoscope",
      price: 85,
      image: "/img/product/2.png",
      deliveryTime: "15 mins",
      size: "Standard",
    },
    {
      id: 3,
      name: "Cosmetic Containers",
      price: 92,
      image: "/img/product/3.png",
      deliveryTime: "12 mins",
      size: "Set of 5",
    },
    {
      id: 4,
      name: "Thermometer Gun",
      price: 68,
      image: "/img/product/4.png",
      deliveryTime: "10 mins",
      size: "Digital",
    },
    {
      id: 5,
      name: "Medical Gloves",
      price: 45,
      image: "/img/product/5.png",
      deliveryTime: "8 mins",
      size: "Box of 100",
    },
    {
      id: 6,
      name: "Face Mask N95",
      price: 120,
      image: "/img/product/6.png",
      deliveryTime: "10 mins",
      size: "Pack of 10",
    },
    {
      id: 7,
      name: "Blood Pressure Monitor",
      price: 150,
      image: "/img/product/7.png",
      deliveryTime: "20 mins",
      size: "Digital",
    },
    {
      id: 8,
      name: "First Aid Kit",
      price: 95,
      image: "/img/product/8.png",
      deliveryTime: "15 mins",
      size: "Complete Set",
    },
    {
      id: 9,
      name: "Hand Sanitizer",
      price: 35,
      image: "/img/product/9.png",
      deliveryTime: "5 mins",
      size: "500ml",
    },
    {
      id: 10,
      name: "Surgical Scissors",
      price: 55,
      image: "/img/product/10.png",
      deliveryTime: "18 mins",
      size: "Stainless Steel",
    },
    {
      id: 11,
      name: "Medical Tape",
      price: 25,
      image: "/img/product/11.png",
      deliveryTime: "8 mins",
      size: "Roll",
    },
    {
      id: 12,
      name: "Oxygen Mask",
      price: 75,
      image: "/img/product/12.png",
      deliveryTime: "12 mins",
      size: "Adult Size",
    },
  ]);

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
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#ff5e14";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "white";
              e.currentTarget.style.color = "#6c757d";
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
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#ff5e14";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "white";
              e.currentTarget.style.color = "#6c757d";
            }}
            aria-label="Next"
          >
            <i className="fas fa-chevron-right fs-5"></i>
          </button>

          {/* Swiper Slider */}
          <Swiper
            slidesPerView={5}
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
              1200: {
                slidesPerView: 5,
                spaceBetween: 30,
              },
            }}
            onSwiper={setSwiperInstance}
            className="w-100"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id}>
                <div
                  className="product-card h-100"
                  style={{
                    backgroundColor: "#fff",
                    borderRadius: "16px",
                    border: "1px solid #f0f0f0",
                    padding: "12px",
                    position: "relative",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: "320px",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow =
                      "0 15px 30px rgba(0,0,0,0.08)";
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.borderColor = "transparent";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.borderColor = "#f0f0f0";
                  }}
                >
         
                

                  {/* Wishlist Icon */}
                  <div
                    style={{
                      position: "absolute",
                      top: "12px",
                      right: "12px",
                      zIndex: 2,
                      color: "#ccc",
                      transition: "color 0.3s",
                      fontSize: "18px",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#ff4d4f")
                    }
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#ccc")}
                  >
                    <i className="far fa-heart"></i>
                  </div>

                  {/* Image */}
                  <div className="product-img mb-3 mt-4 text-center">
                    <Link to={`/product-details`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        style={{
                          height: "140px",
                          width: "100%",
                          objectFit: "contain",
                          transition: "transform 0.3s ease",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.transform = "scale(1.08)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.transform = "scale(1)")
                        }
                      />
                    </Link>
                  </div>

                  {/* Content */}
                  <div className="product-content">
                    <h3
                      style={{
                        fontSize: "15px",
                        fontWeight: "600",
                        color: "#2d3436",
                        marginBottom: "4px",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                      title={product.name}
                    >
                      {product.name}
                    </h3>
                    <p
                      style={{
                        fontSize: "13px",
                        color: "#636e72",
                        marginBottom: "12px",
                      }}
                    >
                      {product.size}
                    </p>

                    <div className="d-flex align-items-center justify-content-between mt-2">
                      <div className="price">
                        <span
                          style={{
                            fontSize: "16px",
                            fontWeight: "700",
                            color: "#2d3436",
                          }}
                        >
                          ₹{product.price}
                        </span>
                      </div>

                      {/* Add Button */}
                      <button
                        className="btn"
                        style={{
                          padding: "6px 24px",
                          border: "1px solid #0A9A73",
                          color: "#0A9A73",
                          backgroundColor: "#fff",
                          borderRadius: "8px",
                          fontSize: "13px",
                          fontWeight: "700",
                          transition: "all 0.3s ease",
                          textTransform: "uppercase",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = "#0A9A73";
                          e.currentTarget.style.color = "#fff";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "#fff";
                          e.currentTarget.style.color = "#0A9A73";
                        }}
                      >
                        ADD
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
