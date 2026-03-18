import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
// import "swiper/css/navigation";

const ServiceSection = () => {
  return (
    <div className="service-area">
      <div className="container">
        <div className="row align-items-end ">
          <div className="col-lg-9">
            <div className="section-title left">
              <h4>
                <img src="/assets/images/home1/section-shape.png" alt="" />
                Our Services
              </h4>
              <h1>Echofy Provide Environment</h1>
              <h1>Best Leading Services</h1>
            </div>
          </div>
          <div className="col-lg-3 custom-swiper-button"></div>
        </div>

        <div className="row">
          <div className="col-lg-12">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={30}
              loop={true}
            //   navigation={true}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 2,
                },
                1200: {
                  slidesPerView: 3,
                },
              }}
              className="service-swiper"
            >
              <SwiperSlide>
                <div className="single-service-box">
                  <div className="service-content">
                    <div className="service-content-icon">
                      <img src="/assets/images/home1/service-icon1.png" alt="" />
                    </div>
                    <h4>Cleaning Ocean</h4>
                    <p>
                      Alternative innovation to ethical network environmental
                      whiteboard transparenes natural to environment
                    </p>
                  </div>

                  <div className="service-thumb">
                    <img src="/assets/images/home1/service-1.jpg" alt="" />
                  </div>

                  <div className="service-box-shape">
                    <img src="/assets/images/home1/service-box-shape.png" alt="" />
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="single-service-box">
                  <div className="service-content">
                    <div className="service-content-icon">
                      <img src="/assets/images/home1/service-icon2.png" alt="" />
                    </div>
                    <h4>Safe Environment</h4>
                    <p>
                      Alternative innovation to ethical network environmental
                      whiteboard transparenes natural to environment
                    </p>
                  </div>

                  <div className="service-thumb">
                    <img src="/assets/images/home1/service-2.jpg" alt="" />
                  </div>

                  <div className="service-box-shape">
                    <img src="/assets/images/home1/service-box-shape.png" alt="" />
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="single-service-box">
                  <div className="service-content">
                    <div className="service-content-icon">
                      <img src="/assets/images/home1/service-icon3.png" alt="" />
                    </div>
                    <h4>Dirty Recycling</h4>
                    <p>
                      Alternative innovation to ethical network environmental
                      whiteboard transparenes natural to environment
                    </p>
                  </div>

                  <div className="service-thumb">
                    <img src="/assets/images/home1/service-3.jpg" alt="" />
                  </div>

                  <div className="service-box-shape">
                    <img src="/assets/images/home1/service-box-shape.png" alt="" />
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="single-service-box">
                  <div className="service-content">
                    <div className="service-content-icon">
                      <img src="/assets/images/home1/service-icon2.png" alt="" />
                    </div>
                    <h4>Safe Environment</h4>
                    <p>
                      Alternative innovation to ethical network environmental
                      whiteboard transparenes natural to environment
                    </p>
                  </div>

                  <div className="service-thumb">
                    <img src="/assets/images/home1/service-2.jpg" alt="" />
                  </div>

                  <div className="service-box-shape">
                    <img src="/assets/images/home1/service-box-shape.png" alt="" />
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceSection;