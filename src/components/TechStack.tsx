import React, { useRef, useEffect } from "react";
import "./styles/TechStack.css";
import { 
  FaJava, 
  FaPython, 
  FaJs, 
  FaReact, 
  FaHtml5, 
  FaCss3Alt, 
  FaDatabase, 
  FaGithub 
} from "react-icons/fa";
import { 
  SiTypescript, 
  SiSpringboot, 
  SiPostgresql 
} from "react-icons/si";
import { TbPlugConnected } from "react-icons/tb";

interface TechItem {
  name: string;
  desc: string;
  icon: React.ReactNode;
}

interface TechCategory {
  title: string;
  items: TechItem[];
}

const techCategories: TechCategory[] = [
  {
    title: "Languages",
    items: [
      {
        name: "Java",
        desc: "Core backend language. Extensive usage for OOP concepts, algorithms, and microservices.",
        icon: <FaJava />
      },
      {
        name: "Python",
        desc: "Used for general-purpose programming, automation scripts, and algorithm design.",
        icon: <FaPython />
      },
      {
        name: "JavaScript",
        desc: "Dynamic scripting language used for frontend logic, event handlers, and web systems.",
        icon: <FaJs />
      },
      {
        name: "TypeScript",
        desc: "Typed superset of JavaScript, adding type safety and structure to complex client-side applications.",
        icon: <SiTypescript />
      }
    ]
  },
  {
    title: "Frameworks & Web Tech",
    items: [
      {
        name: "Spring Boot",
        desc: "Primary framework for scalable backends, RESTful APIs, JWT security, and WebSockets.",
        icon: <SiSpringboot />
      },
      {
        name: "React.js",
        desc: "Frontend framework for building responsive, state-driven interfaces and modular dashboards.",
        icon: <FaReact />
      },
      {
        name: "REST APIs & WebSockets",
        desc: "For building real-time client-server communication channels and modular JSON integrations.",
        icon: <TbPlugConnected />
      },
      {
        name: "HTML5 & CSS3",
        desc: "For semantic layouts, responsive grids, modern flexboxes, animations, and custom styling systems.",
        icon: <div style={{ display: 'flex', gap: '4px' }}><FaHtml5 /><FaCss3Alt /></div>
      }
    ]
  },
  {
    title: "Databases & Tools",
    items: [
      {
        name: "PostgreSQL & SQL",
        desc: "Relational database systems used to design optimized schemas, queries, and handle data persistence.",
        icon: <SiPostgresql />
      },
      {
        name: "DBMS & SQL",
        desc: "Broad database management system experience, query writing, indexing, and administration.",
        icon: <FaDatabase />
      },
      {
        name: "Git & GitHub",
        desc: "Standard version control and team collaboration platform used for source code tracking and QA workflows.",
        icon: <FaGithub />
      }
    ]
  }
];

const TechStack: React.FC = () => {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent, card: HTMLDivElement) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    };

    const cards = cardsRef.current;
    cards.forEach((card) => {
      if (card) {
        card.addEventListener("mousemove", (e) => handleMouseMove(e, card));
      }
    });

    return () => {
      cards.forEach((card) => {
        if (card) {
          card.removeEventListener("mousemove", (e) => handleMouseMove(e, card));
        }
      });
    };
  }, []);

  let cardIndex = 0;

  return (
    <div className="techstack-section" id="techstack">
      <h2 className="techstack-title">
        My <span>Techstack</span>
      </h2>

      <div className="tech-categories">
        {techCategories.map((category, catIdx) => (
          <div className="tech-category-group" key={catIdx}>
            <h3>{category.title}</h3>
            <div className="tech-grid">
              {category.items.map((item, itemIdx) => {
                const currentIdx = cardIndex++;
                return (
                  <div
                    className="tech-card"
                    key={itemIdx}
                    ref={(el) => (cardsRef.current[currentIdx] = el)}
                  >
                    <div className="tech-card-header">
                      <div className="tech-icon">{item.icon}</div>
                      <h4 className="tech-name">{item.name}</h4>
                    </div>
                    <p className="tech-desc">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
