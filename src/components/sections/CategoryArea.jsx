import React from 'react'
import { Link } from 'react-router-dom'

function CategoryArea() {

    return (
       <>
       <div className="ltn__category-area section-bg-1-- pt-50 pb-40">
          <div className="container">
            <div className="row ltn__category-slider-active-six slick-arrow-1 border-bottom">
              <div className="col-12">
                <div className="ltn__category-item ltn__category-item-6 text-center">
                  <div className="ltn__category-item-img">
                    <Link to="/shop">
                      <i className="fas fa-notes-medical"></i>
                    </Link>
                  </div>
                  <div className="ltn__category-item-name">
                    <h6>
                      <Link to="/shop">Best Deals</Link>
                    </h6>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="ltn__category-item ltn__category-item-6 text-center">
                  <div className="ltn__category-item-img">
                    <Link to="/shop">
                      <i className="fas fa-box-tissue"></i>
                    </Link>
                  </div>
                  <div className="ltn__category-item-name">
                    <h6>
                      <Link to="/shop">Germs Pads</Link>
                    </h6>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="ltn__category-item ltn__category-item-6 text-center">
                  <div className="ltn__category-item-img">
                    <Link to="/shop">
                      <i className="fas fa-pump-medical"></i>
                    </Link>
                  </div>
                  <div className="ltn__category-item-name">
                    <h6>
                      <Link to="/shop">Accessories</Link>
                    </h6>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="ltn__category-item ltn__category-item-6 text-center">
                  <div className="ltn__category-item-img">
                    <Link to="/shop">
                      <i className="fas fa-bong"></i>
                    </Link>
                  </div>
                  <div className="ltn__category-item-name">
                    <h6>
                      <Link to="/shop">Medicine Cap</Link>
                    </h6>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="ltn__category-item ltn__category-item-6 text-center">
                  <div className="ltn__category-item-img">
                    <Link to="/shop">
                      <i className="fas fa-tooth"></i>
                    </Link>
                  </div>
                  <div className="ltn__category-item-name">
                    <h6>
                      <Link to="/shop">Dental Item</Link>
                    </h6>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="ltn__category-item ltn__category-item-6 text-center">
                  <div className="ltn__category-item-img">
                    <Link to="/shop">
                      <i className="fas fa-microscope"></i>
                    </Link>
                  </div>
                  <div className="ltn__category-item-name">
                    <h6>
                      <Link to="/shop">Best Deals</Link>
                    </h6>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="ltn__category-item ltn__category-item-6 text-center">
                  <div className="ltn__category-item-img">
                    <Link to="/shop">
                      <i className="fas fa-syringe"></i>
                    </Link>
                  </div>
                  <div className="ltn__category-item-name">
                    <h6>
                      <Link to="/shop">All Products</Link>
                    </h6>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="ltn__category-item ltn__category-item-6 text-center">
                  <div className="ltn__category-item-img">
                    <Link to="/shop">
                      <i className="fas fa-stethoscope"></i>
                    </Link>
                  </div>
                  <div className="ltn__category-item-name">
                    <h6>
                      <Link to="/shop">Germs Pads</Link>
                    </h6>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="ltn__category-item ltn__category-item-6 text-center">
                  <div className="ltn__category-item-img">
                    <Link to="/shop">
                      <i className="fas fa-hand-holding-medical"></i>
                    </Link>
                  </div>
                  <div className="ltn__category-item-name">
                    <h6>
                      <Link to="/shop">Accessories</Link>
                    </h6>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="ltn__category-item ltn__category-item-6 text-center">
                  <div className="ltn__category-item-img">
                    <Link to="/shop">
                      <i className="fas fa-procedures"></i>
                    </Link>
                  </div>
                  <div className="ltn__category-item-name">
                    <h6>
                      <Link to="/shop">Medicine Cap</Link>
                    </h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
       </>
    )
}

export default CategoryArea