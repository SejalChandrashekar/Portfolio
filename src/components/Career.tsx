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
                <h4>Software Developer Intern</h4>
                <h5>Settribe IT Solutions • Pune, India</h5>
              </div>
              <h3>Feb 2026 - May 2026</h3>
            </div>
            <p>
              Built the core backend logic for an Attendance Management System with session tracking, live presence/absence/late classification, and SQL-backed attendance reporting. I also developed a responsive college website and backend endpoints for form handling and dynamic content delivery for real clients.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Vice President</h4>
                <h5>Cyber Security Club</h5>
              </div>
              <h3>Nov 2022 - Apr 2026</h3>
            </div>
            <p>
              Led decision-making, event organization, and publicity campaigns for a 60+ member club. Coordinated awareness sessions and soft-skills workshops while strengthening team communication and leadership skills.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science & Engineering</h4>
                <h5>Sreenidhi Institute of Science and Technology</h5>
              </div>
              <h3>Nov 2022 - Apr 2026</h3>
            </div>
            <p>
              Graduated with a CGPA of 8.2. Built strong foundations in OOP, DBMS, SDLC, Agile methodologies, and full-stack development while balancing academic and leadership responsibilities.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
