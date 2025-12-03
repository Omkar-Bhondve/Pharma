import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function BlogDetails() {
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
                        <h1 className="page-title">News Details</h1>
                        <div className="ltn__breadcrumb-list">
                            <ul>
                                <li><Link to="/"><span className="ltn__secondary-color"><i className="fas fa-home"></i></span> Home</Link></li>
                                <li>News Details</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* BREADCRUMB AREA END */}

    {/* PAGE DETAILS AREA START (blog-details) */}
    <div className="ltn__page-details-area ltn__blog-details-area mb-120">
        <div className="container">
            <div className="row">
                <div className="col-lg-8">
                    <div className="ltn__blog-details-wrap">
                        <div className="ltn__page-details-inner ltn__blog-details-inner">
                            <div className="ltn__blog-meta">
                                <ul>
                                    <li className="ltn__blog-category">
                                        <Link to="#">Knowledge</Link>
                                    </li>
                                </ul>
                            </div>
                            <h2 className="ltn__blog-title">Lorem Ipsum has been the industry's
                                standard dummy text ever since
                            </h2>
                            <div className="ltn__blog-meta">
                                <ul>
                                    <li className="ltn__blog-author">
                                        <Link to="#"><img src="/img/blog/author.jpg" alt="#" />By: Ethan</Link>
                                    </li>
                                    <li className="ltn__blog-date">
                                        <i className="far fa-calendar-alt"></i>June 22, 2020
                                    </li>
                                    <li>
                                        <Link to="#"><i className="far fa-comments"></i>35 Comments</Link>
                                    </li>
                                </ul>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.</p>
                            <img src="/img/blog/35.jpg" alt="Image" />
                            <h2>A cleansing hot shower or bath</h2>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia. </p>
                            <hr />
                            <h2>Setting the mood with incense</h2>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia. </p>
                            <hr />
                            <h2>Setting the mood with incense</h2>
                            <div className="list-item-with-icon-2">
                                <ul>
                                    <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do</li>
                                    <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do</li>
                                    <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do</li>
                                    <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do</li>
                                    <li>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do</li>
                                </ul>
                            </div>
                            <blockquote>
                                <h6 className="ltn__secondary-color mt-0">BY HETMAYAR</h6>
                                Viral dreamcatcher keytar typewriter, aest hetic offal umami. Aesthetic polaroid pug pitchfork post-ironic.
                            </blockquote>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium. </p>

                            <img className="alignleft" src="/img/blog/blog-details/1.jpg" alt="Image" />
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus</p>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem.  </p>


                            <h4>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</h4>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur expedita velit laboriosam est sint laborum eos assumenda, quam voluptatem adipisci, reprehenderit ut nobis blanditiis perspiciatis!</p>
                            <div className="row">
                                <div className="col-lg-6">
                                    <img src="/img/service/31.jpg" alt="Image" />
                                    <label>Image Caption Here</label>
                                </div>
                                <div className="col-lg-6">
                                    <img src="/img/service/32.jpg" alt="Image" />
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Culpa, amet, fuga omnis eligendi sed cupiditate molestias enim autem animi est tempore ipsa corporis. Recusandae, quia.</p>
                            
                        </div>
                        {/* blog-tags-social-media */}
                        <div className="ltn__blog-tags-social-media mt-80 row">
                            <div className="ltn__tagcloud-widget col-lg-8">
                                <h4>Releted Tags</h4>
                                <ul>
                                    <li>
                                        <Link to="#">Popular</Link>
                                    </li>
                                    <li>
                                        <Link to="#">Business</Link>
                                    </li>
                                    <li>
                                        <Link to="#">ux</Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="ltn__social-media text-right text-end col-lg-4">
                                <h4>Social Share</h4>
                                <ul>
                                    <li><Link to="#" title="Facebook"><i className="fab fa-facebook-f"></i></Link></li>
                                    <li><Link to="#" title="Twitter"><i className="fab fa-twitter"></i></Link></li>
                                    <li><Link to="#" title="Linkedin"><i className="fab fa-linkedin"></i></Link></li>
                                    
                                    <li><Link to="#" title="Youtube"><i className="fab fa-youtube"></i></Link></li>
                                </ul>
                            </div>
                        </div>
                        <hr />
                        {/* prev-next-btn */}
                        <div className="ltn__prev-next-btn row mb-50">
                            <div className="blog-prev col-lg-6">
                                <h6>Prev Post</h6>
                                <h3 className="ltn__blog-title"><Link to="#">Tips On Minimalist</Link></h3>
                            </div>
                            <div className="blog-prev blog-next text-right text-end col-lg-6">
                                <h6>Next Post</h6>
                                <h3 className="ltn__blog-title"><Link to="#">Less Is More</Link></h3>
                            </div>
                        </div>
                        <hr />
                        {/* related-post */}
                        <div className="related-post-area mb-50">
                            <h4 className="title-2">Related Post</h4>
                            <div className="row">
                                <div className="col-md-6">
                                    {/* Blog Item */}
                                    <div className="ltn__blog-item ltn__blog-item-6">
                                        <div className="ltn__blog-img">
                                            <Link to="/blog-details"><img src="/img/blog/blog-details/11.jpg" alt="Image" /></Link>
                                        </div>
                                        <div className="ltn__blog-brief">
                                            <div className="ltn__blog-meta">
                                                <ul>
                                                    <li className="ltn__blog-date ltn__secondary-color">
                                                        <i className="far fa-calendar-alt"></i>June 22, 2020
                                                    </li>
                                                </ul>
                                            </div>
                                            <h3 className="ltn__blog-title"><Link to="/blog-details">A series of iOS 7 inspire
                                                vector icons sense.</Link></h3>
                                            <p>Lorem ipsum dolor sit amet, conse ctet ur adipisicing elit, sed doing.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    {/* Blog Item */}
                                    <div className="ltn__blog-item ltn__blog-item-6">
                                        <div className="ltn__blog-img">
                                            <Link to="/blog-details"><img src="/img/blog/blog-details/12.jpg" alt="Image" /></Link>
                                        </div>
                                        <div className="ltn__blog-brief">
                                            <div className="ltn__blog-meta">
                                                <ul>
                                                    <li className="ltn__blog-date ltn__secondary-color">
                                                        <i className="far fa-calendar-alt"></i>June 22, 2020
                                                    </li>
                                                </ul>
                                            </div>
                                            <h3 className="ltn__blog-title"><Link to="/blog-details">A series of iOS 7 inspire
                                                vector icons sense.</Link></h3>
                                            <p>Lorem ipsum dolor sit amet, conse ctet ur adipisicing elit, sed doing.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* comment-area */}
                        <div className="ltn__comment-area mb-50">
                            <div className="ltn-author-introducing clearfix">
                                <div className="author-img">
                                    <img src="/img/blog/author.jpg" alt="Author Image" />
                                </div>
                                <div className="author-info">
                                    <h6>Written by</h6>
                                    <h2>Rosalina D. William</h2>
                                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation is enougn for today.</p>
                                </div>
                            </div>
                            <h4 className="title-2">03 Comments</h4>
                            <div className="ltn__comment-inner">
                                <ul>
                                    <li>
                                        <div className="ltn__comment-item clearfix">
                                            <div className="ltn__commenter-img">
                                                <img src="/img/testimonial/1.jpg" alt="Image" />
                                            </div>
                                            <div className="ltn__commenter-comment">
                                                <h6><Link to="#">Adam Smit</Link></h6>
                                                <span className="comment-date">20th May 2020</span>
                                                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloribus, omnis fugit corporis iste magnam ratione.</p>
                                                <Link to="#" className="ltn__comment-reply-btn"><i className="icon-reply-1"></i>Reply</Link>
                                            </div>
                                        </div>
                                        <ul>
                                            <li>
                                                <div className="ltn__comment-item clearfix">
                                                    <div className="ltn__commenter-img">
                                                        <img src="/img/testimonial/3.jpg" alt="Image" />
                                                    </div>
                                                    <div className="ltn__commenter-comment">
                                                        <h6><Link to="#">Adam Smit</Link></h6>
                                                        <span className="comment-date">21th May 2020</span>
                                                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloribus, omnis fugit corporis iste magnam ratione.</p>
                                                        <Link to="#" className="ltn__comment-reply-btn"><i className="icon-reply-1"></i>Reply</Link>
                                                    </div>
                                                </div>
                                            </li>
                                        </ul>
                                    </li>
                                    <li>
                                        <div className="ltn__comment-item clearfix">
                                            <div className="ltn__commenter-img">
                                                <img src="/img/testimonial/4.jpg" alt="Image" />
                                            </div>
                                            <div className="ltn__commenter-comment">
                                                <h6><Link to="#">Adam Smit</Link></h6>
                                                <span className="comment-date">25th May 2020</span>
                                                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloribus, omnis fugit corporis iste magnam ratione.</p>
                                                <Link to="#" className="ltn__comment-reply-btn"><i className="icon-reply-1"></i>Reply</Link>
                                            </div>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <hr />
                        {/* comment-reply */}
                        <div className="ltn__comment-reply-area ltn__form-box mb-60---">
                            <h4 className="title-2">Post Comment</h4>
                            <form action="#">
                                <div className="input-item input-item-textarea ltn__custom-icon">
                                    <textarea placeholder="Type your comments...."></textarea>
                                </div>
                                <div className="input-item input-item-name ltn__custom-icon">
                                    <input type="text" placeholder="Type your name...." />
                                </div>
                                <div className="input-item input-item-email ltn__custom-icon">
                                    <input type="email" placeholder="Type your email...." />
                                </div>
                                <div className="input-item input-item-website ltn__custom-icon">
                                    <input type="text" name="website" placeholder="Type your website...." />
                                </div>
                                <label className="mb-0 input-info-save"><input type="checkbox" name="agree" /> Save my name, email, and website in this browser for the next time I comment.</label>
                                <div className="btn-wrapper">
                                    <button className="btn theme-btn-1 btn-effect-1 text-uppercase" type="submit"><i className="far fa-comments"></i> Post Comment</button>
                                </div>
                            </form>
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
                                        <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                        <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                        <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                        <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                        <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                        <li className="review-total"> <Link to="#"> ( 1 Reviews )</Link></li>
                                    </ul>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis distinctio, odio, eligendi suscipit reprehenderit atque.</p>
                                <div className="ltn__social-media">
                                    <ul>
                                        <li><Link to="#" title="Facebook"><i className="fab fa-facebook-f"></i></Link></li>
                                        <li><Link to="#" title="Twitter"><i className="fab fa-twitter"></i></Link></li>
                                        <li><Link to="#" title="Linkedin"><i className="fab fa-linkedin"></i></Link></li>
                                        
                                        <li><Link to="#" title="Youtube"><i className="fab fa-youtube"></i></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        {/* Search Widget */}
                        <div className="widget ltn__search-widget">
                            <h4 className="ltn__widget-title ltn__widget-title-border-2">Search Objects</h4>
                            <form action="#">
                                <input type="text" name="search" placeholder="Search your keyword..." />
                                <button type="submit"><i className="fas fa-search"></i></button>
                            </form>
                        </div>
                        {/* Form Widget */}
                        <div className="widget ltn__form-widget">
                            <h4 className="ltn__widget-title ltn__widget-title-border-2">Drop Messege For Book</h4>
                            <form action="#">
                                <input type="text" name="yourname" placeholder="Your Name*" />
                                <input type="text" name="youremail" placeholder="Your e-Mail*" />
                                <textarea name="yourmessage" placeholder="Write Message..."></textarea>
                                <button type="submit" className="btn theme-btn-1">Send Messege</button>
                            </form>
                        </div>
                        {/* Top Rated Product Widget */}
                        <div className="widget ltn__top-rated-product-widget">
                            <h4 className="ltn__widget-title ltn__widget-title-border-2">Top Rated Product</h4>
                            <ul>
                                <li>
                                    <div className="top-rated-product-item clearfix">
                                        <div className="top-rated-product-img">
                                            <Link to="/product-details"><img src="/img/product/1.png" alt="#" /></Link>
                                        </div>
                                        <div className="top-rated-product-info">
                                            <div className="product-ratting">
                                                <ul>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                </ul>
                                            </div>
                                            <h6><Link to="/product-details">Luxury House In Greenville </Link></h6>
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
                                            <Link to="/product-details"><img src="/img/product/2.png" alt="#" /></Link>
                                        </div>
                                        <div className="top-rated-product-info">
                                            <div className="product-ratting">
                                                <ul>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                </ul>
                                            </div>
                                            <h6><Link to="/product-details">Apartment with Subunits</Link></h6>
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
                                            <Link to="/product-details"><img src="/img/product/3.png" alt="#" /></Link>
                                        </div>
                                        <div className="top-rated-product-info">
                                            <div className="product-ratting">
                                                <ul>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                    <li><Link to="#"><i className="fas fa-star"></i></Link></li>
                                                    <li><Link to="#"><i className="fas fa-star-half-alt"></i></Link></li>
                                                    <li><Link to="#"><i className="far fa-star"></i></Link></li>
                                                </ul>
                                            </div>
                                            <h6><Link to="/product-details">3 Rooms Manhattan</Link></h6>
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
                            <h4 className="ltn__widget-title ltn__widget-title-border-2">Top Categories</h4>
                            <ul>
                                <li><Link to="#">Apartments <span>(26)</span></Link></li>
                                <li><Link to="#">Picture Stodio <span>(30)</span></Link></li>
                                <li><Link to="#">Office  <span>(71)</span></Link></li>
                                <li><Link to="#">Luxary Vilas <span>(56)</span></Link></li>
                                <li><Link to="#">Duplex House <span>(60)</span></Link></li>
                            </ul>
                        </div>
                        {/* Popular Post Widget */}
                        <div className="widget ltn__popular-post-widget">
                            <h4 className="ltn__widget-title ltn__widget-title-border-2">Leatest Blogs</h4>
                            <ul>
                                <li>
                                    <div className="popular-post-widget-item clearfix">
                                        <div className="popular-post-widget-img">
                                            <Link to="/blog-details"><img src="/img/team/5.jpg" alt="#" /></Link>
                                        </div>
                                        <div className="popular-post-widget-brief">
                                            <h6><Link to="/blog-details">Lorem ipsum dolor sit
                                                cing elit, sed do.</Link></h6>
                                            <div className="ltn__blog-meta">
                                                <ul>
                                                    <li className="ltn__blog-date">
                                                        <Link to="#"><i className="far fa-calendar-alt"></i>June 22, 2020</Link>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="popular-post-widget-item clearfix">
                                        <div className="popular-post-widget-img">
                                            <Link to="/blog-details"><img src="/img/team/6.jpg" alt="#" /></Link>
                                        </div>
                                        <div className="popular-post-widget-brief">
                                            <h6><Link to="/blog-details">Lorem ipsum dolor sit
                                                cing elit, sed do.</Link></h6>
                                            <div className="ltn__blog-meta">
                                                <ul>
                                                    <li className="ltn__blog-date">
                                                        <Link to="#"><i className="far fa-calendar-alt"></i>June 22, 2020</Link>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="popular-post-widget-item clearfix">
                                        <div className="popular-post-widget-img">
                                            <Link to="/blog-details"><img src="/img/team/7.jpg" alt="#" /></Link>
                                        </div>
                                        <div className="popular-post-widget-brief">
                                            <h6><Link to="/blog-details">Lorem ipsum dolor sit
                                                cing elit, sed do.</Link></h6>
                                            <div className="ltn__blog-meta">
                                                <ul>
                                                    <li className="ltn__blog-date">
                                                        <Link to="#"><i className="far fa-calendar-alt"></i>June 22, 2020</Link>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="popular-post-widget-item clearfix">
                                        <div className="popular-post-widget-img">
                                            <Link to="/blog-details"><img src="/img/team/8.jpg" alt="#" /></Link>
                                        </div>
                                        <div className="popular-post-widget-brief">
                                            <h6><Link to="/blog-details">Lorem ipsum dolor sit
                                                cing elit, sed do.</Link></h6>
                                            <div className="ltn__blog-meta">
                                                <ul>
                                                    <li className="ltn__blog-date">
                                                        <Link to="#"><i className="far fa-calendar-alt"></i>June 22, 2020</Link>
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
                            <h4 className="ltn__widget-title ltn__widget-title-border-2">Twitter Feeds</h4>
                            <ul>
                                <li>
                                    <div className="popular-post-widget-item clearfix">
                                        <div className="popular-post-widget-img">
                                            <Link to="/blog-details"><i className="fab fa-twitter"></i></Link>
                                        </div>
                                        <div className="popular-post-widget-brief">
                                            <p>Carsafe - #Gutenberg ready 
                                                @wordpress
                                                 Theme for Car Service, Auto Parts, Car Dealer available on 
                                                @website
                                                <a href="https://website.net/">https://website.net</a></p>
                                            <div className="ltn__blog-meta">
                                                <ul>
                                                    <li className="ltn__blog-date">
                                                        <Link to="#"><i className="far fa-calendar-alt"></i>June 22, 2020</Link>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="popular-post-widget-item clearfix">
                                        <div className="popular-post-widget-img">
                                            <Link to="/blog-details"><i className="fab fa-twitter"></i></Link>
                                        </div>
                                        <div className="popular-post-widget-brief">
                                            <p>Carsafe - #Gutenberg ready 
                                                @wordpress
                                                 Theme for Car Service, Auto Parts, Car Dealer available on 
                                                @website
                                                <a href="https://website.net/">https://website.net</a></p>
                                            <div className="ltn__blog-meta">
                                                <ul>
                                                    <li className="ltn__blog-date">
                                                        <Link to="#"><i className="far fa-calendar-alt"></i>June 22, 2020</Link>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <div className="popular-post-widget-item clearfix">
                                        <div className="popular-post-widget-img">
                                            <Link to="/blog-details"><i className="fab fa-twitter"></i></Link>
                                        </div>
                                        <div className="popular-post-widget-brief">
                                            <p>Carsafe - #Gutenberg ready 
                                                @wordpress
                                                 Theme for Car Service, Auto Parts, Car Dealer available on 
                                                @website
                                                <a href="https://website.net/">https://website.net</a></p>
                                            <div className="ltn__blog-meta">
                                                <ul>
                                                    <li className="ltn__blog-date">
                                                        <Link to="#"><i className="far fa-calendar-alt"></i>June 22, 2020</Link>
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
                            <h4 className="ltn__widget-title ltn__widget-title-border-2">Follow us</h4>
                            <div className="ltn__social-media-2">
                                <ul>
                                    <li><Link to="#" title="Facebook"><i className="fab fa-facebook-f"></i></Link></li>
                                    <li><Link to="#" title="Twitter"><i className="fab fa-twitter"></i></Link></li>
                                    <li><Link to="#" title="Linkedin"><i className="fab fa-linkedin"></i></Link></li>
                                    <li><Link to="#" title="Instagram"><i className="fab fa-instagram"></i></Link></li>
                                    
                                </ul>
                            </div>
                        </div>
                        {/* Tagcloud Widget */}
                        <div className="widget ltn__tagcloud-widget">
                            <h4 className="ltn__widget-title ltn__widget-title-border-2">Popular Tags</h4>
                            <ul>
                                <li><Link to="#">Popular</Link></li>
                                <li><Link to="#">desgin</Link></li>
                                <li><Link to="#">ux</Link></li>
                                <li><Link to="#">usability</Link></li>
                                <li><Link to="#">develop</Link></li>
                                <li><Link to="#">icon</Link></li>
                                <li><Link to="#">Car</Link></li>
                                <li><Link to="#">Service</Link></li>
                                <li><Link to="#">Repairs</Link></li>
                                <li><Link to="#">Auto Parts</Link></li>
                                <li><Link to="#">Oil</Link></li>
                                <li><Link to="#">Dealer</Link></li>
                                <li><Link to="#">Oil Change</Link></li>
                                <li><Link to="#">Body Color</Link></li>
                            </ul>
                        </div>
                        {/* Banner Widget */}
                        <div className="widget ltn__banner-widget d-none">
                            <Link to="/shop"><img src="/img/banner/2.jpg" alt="#" /></Link>
                        </div>
                        {/* Instagram Widget */}
                        <div className="widget ltn__instagram-widget d-none">
                            <h4 className="ltn__widget-title ltn__widget-title-border">Instagram Feeds</h4>
                            <div className="ltn__instafeed ltn__instafeed-grid insta-grid-gutter"></div>
                        </div>
                        
                    </aside>
                </div>
            </div>
        </div>
    </div>
    {/* PAGE DETAILS AREA END */}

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
