import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    title: "SmartHire AI",
    category: "Resume Analyzer & Parser",
    description:
      "Built a resume analysis tool that extracts skills from uploaded PDF/DOCX files and compares them against job requirements to generate a compatibility score.",
    skills: "Java, Spring Boot, HTML, CSS, JavaScript, REST APIs",
    image: "/images/smarthire-ai.svg",
  },
  {
    title: "Real-Time Chat",
    category: "WebSocket App with Sentiment Analysis",
    description:
      "Created a real-time chat platform with secure JWT authentication, role-based access, and message sentiment analysis for instant conversation feedback.",
    skills: "Java, Spring Boot, WebSockets, JWT, React.js",
    image: "/images/chat-app.svg",
  },
  {
    title: "Smart Health System",
    category: "Patient Records & Analytics Portal",
    description:
      "Developed a full-stack healthcare application to manage patient records, appointments, prescriptions, and health analytics with strong role-based access.",
    skills: "Java, Spring Boot, React.js, PostgreSQL",
    image: "/images/health-system.svg",
  },
];

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>What I built</h4>
                <p>{project.description}</p>
                <h4>Tools and features</h4>
                <p>{project.skills}</p>
              </div>
              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
