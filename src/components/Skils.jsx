const SkillSection = () => {
  return (
    <div className="skill-area">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="section-title left">
              <h4>
                <img src="/assets/images/home1/section-shape.png" alt="" />
                Our Skills
              </h4>
              <h1>Getting A Greener Future</h1>
              <h1>Safe Environment</h1>
              <p className="section-desc">
                Competently cultivate worldwide e-tailers through principle-centered
                value professionally engineer high-payoff deliverables without
                exceptional processes. Rapidiously network cost effective vortals
              </p>
            </div>

            <div className="skills-item">
              <div className="skills-item-content">
                <div className="skills-item-icon">
                  <i className="bi bi-check"></i>
                </div>
                <div className="skills-item-title">
                  <h4>Safe Environment</h4>
                </div>
              </div>
            </div>

            <div className="skills-item">
              <div className="skills-item-content">
                <div className="skills-item-icon">
                  <i className="bi bi-check"></i>
                </div>
                <div className="skills-item-title">
                  <h4>Dirty Recycling</h4>
                </div>
              </div>
            </div>

            <div className="skills-content">
              <p>Recycling</p>
              <div className="skill-bg"></div>
              <div className="skills html">
                <span className="number">90%</span>
              </div>
            </div>

            <div className="skills-content">
              <p>Ocean Cleaning</p>
              <div className="skill-bg"></div>
              <div className="skills css">
                <span className="number">80%</span>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="skills-thumb">
              <img src="/assets/images/home1/skill-thumb.png" alt="" />
              <div className="skills-shape">
                <img src="/assets/images/home1/skill-shape-1.png" alt="" />
              </div>
              <div className="skills-shape-2">
                <img src="/assets/images/home1/skill-shape-2.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillSection;