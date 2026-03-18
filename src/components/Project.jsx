import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const projects = [
  {
    image: "/assets/images/home1/project-4.jpg",
    category: "Climate",
    title: "Ocean Cleaning",
  },
  {
    image: "/assets/images/home1/project-3.jpg",
    category: "Recycling",
    title: "Plustic Recyclin",
  },
  {
    image: "/assets/images/home1/project-1.jpg",
    category: "Climate",
    title: "Cleaning Forest",
  },
  {
    image: "/assets/images/home1/project-2.jpg",
    category: "Environment",
    title: "Climate Solutions",
  },
  {
    image: "/assets/images/home1/project-3.jpg",
    category: "Recycling",
    title: "Plastic Recycling",
  },
];

const ProjectSection = () => {
  return (
    <section className="custom-project-v2">
      <div className="container-fluid">
        <div className="row align-items-end">
          <div className="col-lg-8">
            <div className="custom-project-v2-title">
              <h4>
                <img src="/assets/images/home1/section-shape.png" alt="" />
                Our Projects
              </h4>
              <h2>Finished the Latest Leading</h2>
              <h2>Environmental Works</h2>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="custom-project-nav">
              <button className="project-prev" aria-label="Previous slide">
                <i className="bi bi-arrow-left"></i>
              </button>
              <button className="project-next" aria-label="Next slide">
                <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>

        <div className="custom-project-v2-slider">
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: ".project-prev",
              nextEl: ".project-next",
            }}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            loop={true}
            spaceBetween={28}
            breakpoints={{
              0: { slidesPerView: 1 },
              576: { slidesPerView: 1.2 },
              768: { slidesPerView: 2 },
              1200: { slidesPerView: 4 },
            }}
            className="project-swiper-v2"
          >
            {projects.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="project-card-v2">
                  <div className="project-card-v2-image">
                    <img src={item.image} alt={item.title} />
                  </div>

                  <div className="project-card-v2-content">
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;