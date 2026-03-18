import { useEffect, useState } from "react";

const Counter = ({ target, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <h4>
      {count}
      {suffix}
    </h4>
  );
};

const CounterSection = () => {
  return (
    <div className="counter-area">
      <div className="container">
        <div className="row">

          <div className="col-lg-3 col-md-6 col-sm-6">
            <div className="single-counter-box">
              <div className="conuter-icon">
                <img src="/assets/images/home1/counter-icon-1.png" alt="" />
              </div>
              <div className="counter-content">
                <Counter target={100} suffix="+" />
                <p>Team Member</p>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 col-sm-6">
            <div className="single-counter-box">
              <div className="conuter-icon">
                <img src="/assets/images/home1/counter-icon-2.png" alt="" />
              </div>
              <div className="counter-content">
                <Counter target={960} suffix="+" />
                <p>Complete Works</p>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 col-sm-6">
            <div className="single-counter-box">
              <div className="conuter-icon">
                <img src="/assets/images/home1/counter-icon-3.png" alt="" />
              </div>
              <div className="counter-content">
                <Counter target={38} />
                <p>Award Wining</p>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 col-sm-6">
            <div className="single-counter-box">
              <div className="conuter-icon">
                <img src="/assets/images/home1/counter-icon-4.png" alt="" />
              </div>
              <div className="counter-content">
                <Counter target={4.7} />
                <p>Avg Ratings</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CounterSection;