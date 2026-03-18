const ProcessSection = () => {
  return (
    <div className="process-area">
      <div className="container">
        <div className="row align-items-center" id="poress-row">
          <div className="col-lg-6 col-md-12">
            <div className="porcess-thumb">
              <img src="/assets/images/home1/process-thumb.jpg" alt="" />
            </div>
          </div>

          <div className="col-lg-6 col-md-12">
            <div className="process-left">
              <div className="section-title left">
                <h4>
                  <img src="/assets/images/home1/section-shape.png" alt="" />
                  Contact Us
                </h4>
                <h1>Fresh Environmental</h1>
                <h1>Plant &amp; Safe Trees</h1>
                <p className="section-desc">
                  Competently cultivate worldwide e-tailers through principle-centered
                  value professionally engineer high-payoff deliverables without
                  exceptional processes. Rapidiously network cost effective vortals
                </p>
              </div>

              <div className="echofy-button">
                <a href="#">
                  Contact Us
                  <img src="/assets/images/home1/button-shape.png" alt="" />
                </a>
                <img
                  className="two"
                  src="/assets/images/home1/button-shape-2.png"
                  alt=""
                />
              </div>

              <div className="process-shape">
                <img src="/assets/images/home1/about-shape-2.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessSection;