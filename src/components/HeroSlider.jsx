import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const HeroSlider = () => {
  return (
    <Swiper
      modules={[ Pagination, Autoplay]}
      slidesPerView={1}
      loop={true}
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      className="hero-slider"
    >
      <SwiperSlide>
        <div
          className="hero-area d-flex align-items-center"
          style={{
            backgroundImage: "url('/assets/images/home1/hero-bg-1.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            minHeight: "900px",
          }}
        >
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-12">
                <div className="hero-content">
                  <h4 className="sub-title">Natural Environment</h4>
                  <h1 className="main-title">Be Safe Controls</h1>
                  <h1 className="main-title-2">Environment</h1>
                  <p className="hero-desc">
                    Professionally optimize interdependent intellectual interoperable
                    connect best practices. Progressively fabricate done
                  </p>
                </div>

                <div className="echofy-button">
                  <a href="#">
                    Let’s Talk{" "}
                    <img src="/assets/images/home1/button-shape.png" alt="" />
                  </a>
                  <img
                    className="two"
                    src="/assets/images/home1/button-shape-2.png"
                    alt=""
                  />
                </div>

                <div className="echofy-button two">
                  <a href="#">Read More</a>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-social-icon">
            <ul>
              <li>
                <a href="#"><i className="fab fa-facebook-f"></i></a>
              </li>
              <li>
                <a href="#"><i className="fab fa-twitter"></i></a>
              </li>
              <li>
                <a href="#"><i className="fab fa-linkedin-in"></i></a>
              </li>
              <li className="text">Follow Us</li>
            </ul>
          </div>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div
          className="hero-area hero-style d-flex align-items-center"
          style={{
            backgroundImage: "url('/assets/images/home1/hero-bg2.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            minHeight: "900px",
          }}
        >
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-12">
                <div className="hero-content">
                  <h4 className="sub-title">Natural Environment</h4>
                  <h1 className="main-title">Be Safe Controls</h1>
                  <h1 className="main-title-2">Environment</h1>
                  <p className="hero-desc">
                    Professionally optimize interdependent intellectual interoperable
                    connect best practices. Progressively fabricate done
                  </p>
                </div>

                <div className="echofy-button">
                  <a href="#">
                    Let’s Talk{" "}
                    <img src="/assets/images/home1/button-shape.png" alt="" />
                  </a>
                  <img
                    className="two"
                    src="/assets/images/home1/button-shape-2.png"
                    alt=""
                  />
                </div>

                <div className="echofy-button two">
                  <a href="#">Read More</a>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-social-icon">
            <ul>
              <li>
                <a href="#"><i className="fab fa-facebook-f"></i></a>
              </li>
              <li>
                <a href="#"><i className="fab fa-twitter"></i></a>
              </li>
              <li>
                <a href="#"><i className="fab fa-linkedin-in"></i></a>
              </li>
              <li className="text">Follow Us</li>
            </ul>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
};

export default HeroSlider;