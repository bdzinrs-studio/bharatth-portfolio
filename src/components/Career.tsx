import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>UI/UX Designer</h4>
                <h5>Freelance / Contract</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Designed 200+ UI screens and high-conversion landing pages for startups. Translated product requirements into visually compelling, pixel-perfect designs ready for implementation.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>UI/UX Designer</h4>
                <h5>Freelance / Contract</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Built and maintained comprehensive design systems, reusable components, and style guides. Collaborated closely with developers to ensure accurate UI handoff and styling consistency.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>UI/UX Designer</h4>
                <h5>Freelance / Contract</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Creating web, mobile, and tablet-compatible UI concepts focusing on clean, modern interfaces, usability principles, and responsive adaptive design for continuous user engagement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
