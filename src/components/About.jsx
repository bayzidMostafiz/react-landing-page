const AboutSection = () => {
  return (
    <div className="about-area">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Image */}
          <div className="col-lg-6">
            <div className="about-thumb">
              <img src="/assets/images/home1/about-thumb.png" alt="" />
              <img
                className="about-thumb-shape"
                src="/assets/images/home1/about-award.png"
                alt=""
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="col-lg-6">
            <div className="about-right">

              {/* Section Title */}
              <div className="section-title left">
                <h4>
                  <img src="/assets/images/home1/section-shape.png" alt="" />
                  About Echofy
                </h4>
                <h1>Environmental Sustainable</h1>
                <h1>Forever Green Future</h1>
              </div>

              {/* Box 1 */}
              <div className="single-about-box">
                <div className="about-box-icon">
                  <img src="/assets/images/home1/about-icon-1.png" alt="" />
                </div>
                <div className="about-box-content">
                  <h4>Economic Benifits</h4>
                  <p>
                    Alternative innovation after ethical to network environmental
                    whiteboard transparent growth natural done
                  </p>
                </div>
              </div>

              {/* Box 2 */}
              <div className="single-about-box">
                <div className="about-box-icon">
                  <img src="/assets/images/home1/about-icon-2.png" alt="" />
                </div>
                <div className="about-box-content">
                  <h4>Safe Environment</h4>
                  <p>
                    Alternative innovation after ethical to network environmental
                    whiteboard transparent growth natural done
                  </p>
                </div>
              </div>

              {/* Button */}
              <div className="echofy-button">
                <a href="#">
                  More About
                  <img
                    src="/assets/images/home1/button-shape.png"
                    alt=""
                  />
                </a>
                <img
                  className="two"
                  src="/assets/images/home1/button-shape-2.png"
                  alt=""
                />
              </div>

              {/* Shapes */}
              <div className="about-shape-1">
                <img src="/assets/images/home1/about-shape-1.png" alt="" />
              </div>

              <div className="about-shape-2">
                <img src="/assets/images/home1/about-shape-2.png" alt="" />
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AboutSection;