import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Blog() {
  useEffect(() => {
    const event = new Event("page-loaded");
    window.dispatchEvent(event);
  }, []);

  return (
    <>
      <div className="body-wrapper">
        <div className="ltn__blog-area mt-40 mb-120">
          <div className="container">
            <div className="row">
              <div className="col-lg-8">
                <div className="ltn__blog-list-wrap">
                  {/* Blog Item */}
                  <div className="ltn__blog-item ltn__blog-item-5">
                    <div className="ltn__blog-img">
                      <Link to="/blog-details">
                        <img src="/img/blog/31.jpg" alt="Image" />
                      </Link>
                    </div>
                    <div className="ltn__blog-brief">
                      <div className="ltn__blog-meta">
                        <ul>
                          <li className="ltn__blog-category">
                            <Link to="#">Real Estate</Link>
                          </li>
                        </ul>
                      </div>
                      <h3 className="ltn__blog-title">
                        <Link to="/blog-details">
                          Lorem Ipsum has been the industry's standard dummy
                          text ever since
                        </Link>
                      </h3>
                      <div className="ltn__blog-meta">
                        <ul>
                          <li>
                            <Link to="#">
                              <i className="far fa-eye"></i>232 Views
                            </Link>
                          </li>
                          <li>
                            <Link to="#">
                              <i className="far fa-comments"></i>35 Comments
                            </Link>
                          </li>
                          <li className="ltn__blog-date">
                            <i className="far fa-calendar-alt"></i>June 22, 2020
                          </li>
                        </ul>
                      </div>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit, sed do eiusmod tempor incididunt ut labore et
                        dolore magna aliqua. Ut enim ad minim veniam, quis
                        nostrud exercitation ullamco laboris nisi ut aliquip ex
                        ea commodo consequat. Duis aute irure dolor in
                        reprehenderit in voluptate velit esse cillum dolore
                      </p>
                      <div className="ltn__blog-meta-btn">
                        <div className="ltn__blog-meta">
                          <ul>
                            <li className="ltn__blog-author">
                              <Link to="#">
                                <img src="/img/blog/author.jpg" alt="#" />
                                By: Ethan
                              </Link>
                            </li>
                          </ul>
                        </div>
                        <div className="ltn__blog-btn">
                          <Link to="/blog-details">
                            <i className="fas fa-arrow-right"></i>Read more
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Blog Item (Video) */}
                  <div className="ltn__blog-item ltn__blog-item-5 ltn__blog-item-video">
                    <div className="ltn__video-img">
                      <img src="/img/blog/32.jpg" alt="video popup bg image" />
                      <a
                        className="ltn__video-icon-2 ltn__secondary-bg ltn__video-icon-2-border---"
                        href="https://www.youtube.com/embed/X7R-q9rsrtU?autoPlay=1&amp;showinfo=0"
                        data-rel="lightcase:myCollection"
                      >
                        <i className="fa fa-play"></i>
                      </a>
                    </div>
                    <div className="ltn__blog-brief">
                      <div className="ltn__blog-meta">
                        <ul>
                          <li className="ltn__blog-category">
                            <Link to="#">Business</Link>
                          </li>
                        </ul>
                      </div>
                      <h3 className="ltn__blog-title">
                        <Link to="/blog-details">
                          Adipisicing elit, sed do eiusmod tempor incididunt ut
                          labore et dolore.
                        </Link>
                      </h3>
                      <div className="ltn__blog-meta">
                        <ul>
                          <li>
                            <Link to="#">
                              <i className="far fa-eye"></i>232 Views
                            </Link>
                          </li>
                          <li>
                            <Link to="#">
                              <i className="far fa-comments"></i>35 Comments
                            </Link>
                          </li>
                          <li className="ltn__blog-date">
                            <i className="far fa-calendar-alt"></i>June 22, 2020
                          </li>
                        </ul>
                      </div>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit, sed do eiusmod tempor incididunt ut labore et
                        dolore magna aliqua. Ut enim ad minim veniam, quis
                        nostrud exercitation ullamco laboris nisi ut aliquip ex
                        ea commodo consequat. Duis aute irure dolor in
                        reprehenderit in voluptate velit esse cillum dolore
                      </p>
                      <div className="ltn__blog-meta-btn">
                        <div className="ltn__blog-meta">
                          <ul>
                            <li className="ltn__blog-author">
                              <Link to="#">
                                <img src="/img/blog/author.jpg" alt="#" />
                                By: Ethan
                              </Link>
                            </li>
                          </ul>
                        </div>
                        <div className="ltn__blog-btn">
                          <Link to="/blog-details">
                            <i className="fas fa-arrow-right"></i>Read more
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Blog Item (Gallery) */}
                  <div className="ltn__blog-item ltn__blog-item-5 ltn__blog-item-gallery">
                    <div className="ltn__blog-gallery-active slick-arrow-1 slick-arrow-1-inner">
                      <div className="ltn__blog-gallery-item">
                        <Link to="/blog-details">
                          <img src="/img/blog/33.jpg" alt="Image" />
                        </Link>
                      </div>
                      <div className="ltn__blog-gallery-item">
                        <Link to="/blog-details">
                          <img src="/img/blog/34.jpg" alt="Image" />
                        </Link>
                      </div>
                      <div className="ltn__blog-gallery-item">
                        <Link to="/blog-details">
                          <img src="/img/blog/31.jpg" alt="Image" />
                        </Link>
                      </div>
                    </div>
                    <div className="ltn__blog-brief">
                      <div className="ltn__blog-meta">
                        <ul>
                          <li className="ltn__blog-category">
                            <Link to="#">Business</Link>
                          </li>
                        </ul>
                      </div>
                      <h3 className="ltn__blog-title">
                        <Link to="/blog-details">
                          Magna aliqua. Ut enim ad minim venia m, quis nostrud
                          exercitation ullamco
                        </Link>
                      </h3>
                      <div className="ltn__blog-meta">
                        <ul>
                          <li>
                            <Link to="#">
                              <i className="far fa-eye"></i>232 Views
                            </Link>
                          </li>
                          <li>
                            <Link to="#">
                              <i className="far fa-comments"></i>35 Comments
                            </Link>
                          </li>
                          <li className="ltn__blog-date">
                            <i className="far fa-calendar-alt"></i>June 22, 2020
                          </li>
                        </ul>
                      </div>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit, sed do eiusmod tempor incididunt ut labore et
                        dolore magna aliqua. Ut enim ad minim veniam, quis
                        nostrud exercitation ullamco laboris nisi ut aliquip ex
                        ea commodo consequat. Duis aute irure dolor in
                        reprehenderit in voluptate velit esse cillum dolore
                      </p>
                      <div className="ltn__blog-meta-btn">
                        <div className="ltn__blog-meta">
                          <ul>
                            <li className="ltn__blog-author">
                              <Link to="#">
                                <img src="/img/blog/author.jpg" alt="#" />
                                By: Ethan
                              </Link>
                            </li>
                          </ul>
                        </div>
                        <div className="ltn__blog-btn">
                          <Link to="/blog-details">
                            <i className="fas fa-arrow-right"></i>Read more
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Blog Item (Audio) */}
                  <div className="ltn__blog-item ltn__blog-item-5 ltn__blog-item-audio">
                    <div className="post-audio embed-responsive embed-responsive-16by9">
                      <iframe src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/837045328&amp;color=%23ff5500&amp;auto_play=false&amp;hide_related=false&amp;show_comments=true&amp;show_user=true&amp;show_reposts=false&amp;show_teaser=true&amp;visual=true"></iframe>
                    </div>
                    <div className="ltn__blog-brief">
                      <div className="ltn__blog-meta">
                        <ul>
                          <li className="ltn__blog-category">
                            <Link to="#">Business</Link>
                          </li>
                        </ul>
                      </div>
                      <h3 className="ltn__blog-title">
                        <Link to="/blog-details">
                          Laboris nisi ut aliquip ex ea commodo consequat. Duis
                          aute irure dolor.
                        </Link>
                      </h3>
                      <div className="ltn__blog-meta">
                        <ul>
                          <li>
                            <Link to="#">
                              <i className="far fa-eye"></i>232 Views
                            </Link>
                          </li>
                          <li>
                            <Link to="#">
                              <i className="far fa-comments"></i>35 Comments
                            </Link>
                          </li>
                          <li className="ltn__blog-date">
                            <i className="far fa-calendar-alt"></i>June 22, 2020
                          </li>
                        </ul>
                      </div>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit, sed do eiusmod tempor incididunt ut labore et
                        dolore magna aliqua. Ut enim ad minim veniam, quis
                        nostrud exercitation ullamco laboris nisi ut aliquip ex
                        ea commodo consequat. Duis aute irure dolor in
                        reprehenderit in voluptate velit esse cillum dolore
                      </p>
                      <div className="ltn__blog-meta-btn">
                        <div className="ltn__blog-meta">
                          <ul>
                            <li className="ltn__blog-author">
                              <Link to="#">
                                <img src="/img/blog/author.jpg" alt="#" />
                                By: Ethan
                              </Link>
                            </li>
                          </ul>
                        </div>
                        <div className="ltn__blog-btn">
                          <Link to="/blog-details">
                            <i className="fas fa-arrow-right"></i>Read more
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Blog Item (No Image) */}
                  <div className="ltn__blog-item ltn__blog-item-5 ltn__blog-item-no-image">
                    <div className="ltn__blog-brief">
                      <div className="ltn__blog-meta">
                        <ul>
                          <li className="ltn__blog-category">
                            <Link to="#">Business</Link>
                          </li>
                        </ul>
                      </div>
                      <h3 className="ltn__blog-title">
                        <Link to="/blog-details">
                          In reprehenderit in voluptate velit esse cillum dolore
                          eu fugiat nulla pariatur.
                        </Link>
                      </h3>
                      <div className="ltn__blog-meta">
                        <ul>
                          <li>
                            <Link to="#">
                              <i className="far fa-eye"></i>232 Views
                            </Link>
                          </li>
                          <li>
                            <Link to="#">
                              <i className="far fa-comments"></i>35 Comments
                            </Link>
                          </li>
                          <li className="ltn__blog-date">
                            <i className="far fa-calendar-alt"></i>June 22, 2020
                          </li>
                        </ul>
                      </div>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit, sed do eiusmod tempor incididunt ut labore et
                        dolore magna aliqua. Ut enim ad minim veniam, quis
                        nostrud exercitation ullamco laboris nisi ut aliquip ex
                        ea commodo consequat. Duis aute irure dolor in
                        reprehenderit in voluptate velit esse cillum dolore
                      </p>
                      <div className="ltn__blog-meta-btn">
                        <div className="ltn__blog-meta">
                          <ul>
                            <li className="ltn__blog-author">
                              <Link to="#">
                                <img src="/img/blog/author.jpg" alt="#" />
                                By: Ethan
                              </Link>
                            </li>
                          </ul>
                        </div>
                        <div className="ltn__blog-btn">
                          <Link to="/blog-details">
                            <i className="fas fa-arrow-right"></i>Read more
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Blog Item (Quote) */}
                  <div
                    className="ltn__blog-item ltn__blog-item-5 ltn__blog-item-quote bg-image bg-overlay-theme-90"
                    data-bs-bg="img/blog/3.jpg"
                  >
                    <div className="ltn__blog-brief">
                      <blockquote>
                        <Link to="/blog-details">
                          Excepteur sint occaecat cupida tat non proident, sunt
                          in.
                        </Link>
                      </blockquote>
                      <div className="ltn__blog-meta mb-0">
                        <ul>
                          <li>
                            <Link to="#">
                              <i className="far fa-eye"></i>232 Views
                            </Link>
                          </li>
                          <li>
                            <Link to="#">
                              <i className="far fa-comments"></i>35 Comments
                            </Link>
                          </li>
                          <li className="ltn__blog-date">
                            <i className="far fa-calendar-alt"></i>June 22, 2020
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  {/* Blog Item (Background Image) */}
                  <div
                    className="ltn__blog-item ltn__blog-item-5 ltn__blog-item-bg-image bg-image bg-overlay-white-90"
                    data-bs-bg="img/blog/2.jpg"
                  >
                    <div className="ltn__blog-brief">
                      <div className="ltn__blog-meta">
                        <ul>
                          <li className="ltn__blog-category">
                            <Link to="#">Business</Link>
                          </li>
                        </ul>
                      </div>
                      <h3 className="ltn__blog-title">
                        <Link to="/blog-details">
                          Culpa qui officia deserunt mollit anim id est laborum.
                          Sed ut perspiciatis
                        </Link>
                      </h3>
                      <div className="ltn__blog-meta mb-0">
                        <ul>
                          <li>
                            <Link to="#">
                              <i className="far fa-eye"></i>232 Views
                            </Link>
                          </li>
                          <li>
                            <Link to="#">
                              <i className="far fa-comments"></i>35 Comments
                            </Link>
                          </li>
                          <li className="ltn__blog-date">
                            <i className="far fa-calendar-alt"></i>June 22, 2020
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  {/*  */}
                </div>
                <div className="row">
                  <div className="col-lg-12">
                    <div className="ltn__pagination-area text-center">
                      <div className="ltn__pagination">
                        <ul>
                          <li>
                            <Link to="#">
                              <i className="fas fa-angle-double-left"></i>
                            </Link>
                          </li>
                          <li>
                            <Link to="#">1</Link>
                          </li>
                          <li className="active">
                            <Link to="#">2</Link>
                          </li>
                          <li>
                            <Link to="#">3</Link>
                          </li>
                          <li>
                            <Link to="#">...</Link>
                          </li>
                          <li>
                            <Link to="#">10</Link>
                          </li>
                          <li>
                            <Link to="#">
                              <i className="fas fa-angle-double-right"></i>
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <aside className="sidebar-area blog-sidebar ltn__right-sidebar">
                  {/* Author Widget */}
                  <div className="widget ltn__author-widget">
                    <div className="ltn__author-widget-inner text-center">
                      <img src="/img/team/4.jpg" alt="Image" />
                      <h5>Rosalina D. Willaimson</h5>
                      <small>Traveller/Photographer</small>
                      <div className="product-ratting">
                        <ul>
                          <li>
                            <Link to="#">
                              <i className="fas fa-star"></i>
                            </Link>
                          </li>
                          <li>
                            <Link to="#">
                              <i className="fas fa-star"></i>
                            </Link>
                          </li>
                          <li>
                            <Link to="#">
                              <i className="fas fa-star"></i>
                            </Link>
                          </li>
                          <li>
                            <Link to="#">
                              <i className="fas fa-star-half-alt"></i>
                            </Link>
                          </li>
                          <li>
                            <Link to="#">
                              <i className="far fa-star"></i>
                            </Link>
                          </li>
                          <li className="review-total">
                            {" "}
                            <Link to="#"> ( 1 Reviews )</Link>
                          </li>
                        </ul>
                      </div>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit. Veritatis distinctio, odio, eligendi suscipit
                        reprehenderit atque.
                      </p>
                      <div className="ltn__social-media">
                        <ul>
                          <li>
                            <Link to="#" title="Facebook">
                              <i className="fab fa-facebook-f"></i>
                            </Link>
                          </li>
                          <li>
                            <Link to="#" title="Twitter">
                              <i className="fab fa-twitter"></i>
                            </Link>
                          </li>
                          <li>
                            <Link to="#" title="Linkedin">
                              <i className="fab fa-linkedin"></i>
                            </Link>
                          </li>

                          <li>
                            <Link to="#" title="Youtube">
                              <i className="fab fa-youtube"></i>
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  {/* Search Widget */}
                  <div className="widget ltn__search-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border-2">
                      Search Objects
                    </h4>
                    <form action="#">
                      <input
                        type="text"
                        name="search"
                        placeholder="Search your keyword..."
                      />
                      <button type="submit">
                        <i className="fas fa-search"></i>
                      </button>
                    </form>
                  </div>
                  {/* Form Widget */}
                  <div className="widget ltn__form-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border-2">
                      Drop Messege For Book
                    </h4>
                    <form action="#">
                      <input
                        type="text"
                        name="yourname"
                        placeholder="Your Name*"
                      />
                      <input
                        type="text"
                        name="youremail"
                        placeholder="Your e-Mail*"
                      />
                      <textarea
                        name="yourmessage"
                        placeholder="Write Message..."
                      ></textarea>
                      <button type="submit" className="btn theme-btn-1">
                        Send Messege
                      </button>
                    </form>
                  </div>
                  {/* Top Rated Product Widget */}
                  <div className="widget ltn__top-rated-product-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border-2">
                      Top Rated Product
                    </h4>
                    <ul>
                      <li>
                        <div className="top-rated-product-item clearfix">
                          <div className="top-rated-product-img">
                            <Link to="/product-details">
                              <img src="/img/product/1.png" alt="#" />
                            </Link>
                          </div>
                          <div className="top-rated-product-info">
                            <div className="product-ratting">
                              <ul>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <h6>
                              <Link to="/product-details">
                                Luxury House In Greenville{" "}
                              </Link>
                            </h6>
                            <div className="product-price">
                              <span>$30,000.00</span>
                              <del>$35,000.00</del>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="top-rated-product-item clearfix">
                          <div className="top-rated-product-img">
                            <Link to="/product-details">
                              <img src="/img/product/2.png" alt="#" />
                            </Link>
                          </div>
                          <div className="top-rated-product-info">
                            <div className="product-ratting">
                              <ul>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <h6>
                              <Link to="/product-details">
                                Apartment with Subunits
                              </Link>
                            </h6>
                            <div className="product-price">
                              <span>$30,000.00</span>
                              <del>$35,000.00</del>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="top-rated-product-item clearfix">
                          <div className="top-rated-product-img">
                            <Link to="/product-details">
                              <img src="/img/product/3.png" alt="#" />
                            </Link>
                          </div>
                          <div className="top-rated-product-info">
                            <div className="product-ratting">
                              <ul>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="fas fa-star-half-alt"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link to="#">
                                    <i className="far fa-star"></i>
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <h6>
                              <Link to="/product-details">
                                3 Rooms Manhattan
                              </Link>
                            </h6>
                            <div className="product-price">
                              <span>$30,000.00</span>
                              <del>$35,000.00</del>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                  {/* Menu Widget (Category) */}
                  <div className="widget ltn__menu-widget ltn__menu-widget-2--- ltn__menu-widget-2-color-2---">
                    <h4 className="ltn__widget-title ltn__widget-title-border-2">
                      Top Categories
                    </h4>
                    <ul>
                      <li>
                        <Link to="#">
                          Apartments <span>(26)</span>
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          Picture Stodio <span>(30)</span>
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          Office <span>(71)</span>
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          Luxary Vilas <span>(56)</span>
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          Duplex House <span>(60)</span>
                        </Link>
                      </li>
                    </ul>
                  </div>
                  {/* Popular Post Widget */}
                  <div className="widget ltn__popular-post-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border-2">
                      Leatest Blogs
                    </h4>
                    <ul>
                      <li>
                        <div className="popular-post-widget-item clearfix">
                          <div className="popular-post-widget-img">
                            <Link to="/blog-details">
                              <img src="/img/team/5.jpg" alt="#" />
                            </Link>
                          </div>
                          <div className="popular-post-widget-brief">
                            <h6>
                              <Link to="/blog-details">
                                Lorem ipsum dolor sit cing elit, sed do.
                              </Link>
                            </h6>
                            <div className="ltn__blog-meta">
                              <ul>
                                <li className="ltn__blog-date">
                                  <Link to="#">
                                    <i className="far fa-calendar-alt"></i>June
                                    22, 2020
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="popular-post-widget-item clearfix">
                          <div className="popular-post-widget-img">
                            <Link to="/blog-details">
                              <img src="/img/team/6.jpg" alt="#" />
                            </Link>
                          </div>
                          <div className="popular-post-widget-brief">
                            <h6>
                              <Link to="/blog-details">
                                Lorem ipsum dolor sit cing elit, sed do.
                              </Link>
                            </h6>
                            <div className="ltn__blog-meta">
                              <ul>
                                <li className="ltn__blog-date">
                                  <Link to="#">
                                    <i className="far fa-calendar-alt"></i>June
                                    22, 2020
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="popular-post-widget-item clearfix">
                          <div className="popular-post-widget-img">
                            <Link to="/blog-details">
                              <img src="/img/team/7.jpg" alt="#" />
                            </Link>
                          </div>
                          <div className="popular-post-widget-brief">
                            <h6>
                              <Link to="/blog-details">
                                Lorem ipsum dolor sit cing elit, sed do.
                              </Link>
                            </h6>
                            <div className="ltn__blog-meta">
                              <ul>
                                <li className="ltn__blog-date">
                                  <Link to="#">
                                    <i className="far fa-calendar-alt"></i>June
                                    22, 2020
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="popular-post-widget-item clearfix">
                          <div className="popular-post-widget-img">
                            <Link to="/blog-details">
                              <img src="/img/team/8.jpg" alt="#" />
                            </Link>
                          </div>
                          <div className="popular-post-widget-brief">
                            <h6>
                              <Link to="/blog-details">
                                Lorem ipsum dolor sit cing elit, sed do.
                              </Link>
                            </h6>
                            <div className="ltn__blog-meta">
                              <ul>
                                <li className="ltn__blog-date">
                                  <Link to="#">
                                    <i className="far fa-calendar-alt"></i>June
                                    22, 2020
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                  {/* Popular Post Widget (Twitter Post) */}
                  <div className="widget ltn__popular-post-widget ltn__twitter-post-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border-2">
                      Twitter Feeds
                    </h4>
                    <ul>
                      <li>
                        <div className="popular-post-widget-item clearfix">
                          <div className="popular-post-widget-img">
                            <Link to="/blog-details">
                              <i className="fab fa-twitter"></i>
                            </Link>
                          </div>
                          <div className="popular-post-widget-brief">
                            <p>
                              Carsafe - #Gutenberg ready @wordpress Theme for
                              Car Service, Auto Parts, Car Dealer available on
                              @website
                              <a href="https://website.net/">
                                https://website.net
                              </a>
                            </p>
                            <div className="ltn__blog-meta">
                              <ul>
                                <li className="ltn__blog-date">
                                  <Link to="#">
                                    <i className="far fa-calendar-alt"></i>June
                                    22, 2020
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="popular-post-widget-item clearfix">
                          <div className="popular-post-widget-img">
                            <Link to="/blog-details">
                              <i className="fab fa-twitter"></i>
                            </Link>
                          </div>
                          <div className="popular-post-widget-brief">
                            <p>
                              Carsafe - #Gutenberg ready @wordpress Theme for
                              Car Service, Auto Parts, Car Dealer available on
                              @website
                              <a href="https://website.net/">
                                https://website.net
                              </a>
                            </p>
                            <div className="ltn__blog-meta">
                              <ul>
                                <li className="ltn__blog-date">
                                  <Link to="#">
                                    <i className="far fa-calendar-alt"></i>June
                                    22, 2020
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="popular-post-widget-item clearfix">
                          <div className="popular-post-widget-img">
                            <Link to="/blog-details">
                              <i className="fab fa-twitter"></i>
                            </Link>
                          </div>
                          <div className="popular-post-widget-brief">
                            <p>
                              Carsafe - #Gutenberg ready @wordpress Theme for
                              Car Service, Auto Parts, Car Dealer available on
                              @website
                              <a href="https://website.net/">
                                https://website.net
                              </a>
                            </p>
                            <div className="ltn__blog-meta">
                              <ul>
                                <li className="ltn__blog-date">
                                  <Link to="#">
                                    <i className="far fa-calendar-alt"></i>June
                                    22, 2020
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                  {/* Social Media Widget */}
                  <div className="widget ltn__social-media-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border-2">
                      Follow us
                    </h4>
                    <div className="ltn__social-media-2">
                      <ul>
                        <li>
                          <Link to="#" title="Facebook">
                            <i className="fab fa-facebook-f"></i>
                          </Link>
                        </li>
                        <li>
                          <Link to="#" title="Twitter">
                            <i className="fab fa-twitter"></i>
                          </Link>
                        </li>
                        <li>
                          <Link to="#" title="Linkedin">
                            <i className="fab fa-linkedin"></i>
                          </Link>
                        </li>
                        <li>
                          <Link to="#" title="Instagram">
                            <i className="fab fa-instagram"></i>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                  {/* Tagcloud Widget */}
                  <div className="widget ltn__tagcloud-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border-2">
                      Popular Tags
                    </h4>
                    <ul>
                      <li>
                        <Link to="#">Popular</Link>
                      </li>
                      <li>
                        <Link to="#">desgin</Link>
                      </li>
                      <li>
                        <Link to="#">ux</Link>
                      </li>
                      <li>
                        <Link to="#">usability</Link>
                      </li>
                      <li>
                        <Link to="#">develop</Link>
                      </li>
                      <li>
                        <Link to="#">icon</Link>
                      </li>
                      <li>
                        <Link to="#">Car</Link>
                      </li>
                      <li>
                        <Link to="#">Service</Link>
                      </li>
                      <li>
                        <Link to="#">Repairs</Link>
                      </li>
                      <li>
                        <Link to="#">Auto Parts</Link>
                      </li>
                      <li>
                        <Link to="#">Oil</Link>
                      </li>
                      <li>
                        <Link to="#">Dealer</Link>
                      </li>
                      <li>
                        <Link to="#">Oil Change</Link>
                      </li>
                      <li>
                        <Link to="#">Body Color</Link>
                      </li>
                    </ul>
                  </div>
                  {/* Banner Widget */}
                  <div className="widget ltn__banner-widget d-none">
                    <Link to="/shop">
                      <img src="/img/banner/2.jpg" alt="#" />
                    </Link>
                  </div>
                  {/* Instagram Widget */}
                  <div className="widget ltn__instagram-widget d-none">
                    <h4 className="ltn__widget-title ltn__widget-title-border">
                      Instagram Feeds
                    </h4>
                    <div className="ltn__instafeed ltn__instafeed-grid insta-grid-gutter"></div>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
        {/* BLOG AREA END */}

        {/* CALL TO ACTION START (call-to-action-6) */}
        <div
          className="ltn__call-to-action-area call-to-action-6 before-bg-bottom"
          data-bs-bg="img/1.jpg--"
        >
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="call-to-action-inner call-to-action-inner-6 ltn__secondary-bg position-relative text-center---">
                  <div className="coll-to-info text-color-white">
                    <h1>
                      Buy medical disposable face mask <br /> to protect your
                      loved ones
                    </h1>
                  </div>
                  <div className="btn-wrapper">
                    <Link className="btn btn-effect-3 btn-white" to="/shop">
                      Explore Products <i className="icon-next"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
 
    </>
  );
}
