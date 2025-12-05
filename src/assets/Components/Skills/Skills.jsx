import "./Skills.css";
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaGitAlt, 
  FaBootstrap 
} from "react-icons/fa";
import { SiTypescript, SiTailwindcss, SiRedux, SiFigma } from "react-icons/si";

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>

      <div className="skills-grid">
        <div className="skill-card"><FaHtml5 /><span>HTML</span></div>
        <div className="skill-card"><FaCss3Alt /><span>CSS</span></div>
        <div className="skill-card"><FaJs /><span>JavaScript</span></div>
        <div className="skill-card"><SiTypescript /><span>TypeScript</span></div>
        <div className="skill-card"><FaReact /><span>React</span></div>
        <div className="skill-card"><SiRedux /><span>Redux</span></div>
        <div className="skill-card"><FaBootstrap /><span>Bootstrap</span></div>
        <div className="skill-card"><SiTailwindcss /><span>Tailwind</span></div>
        <div className="skill-card"><SiFigma /><span>UI/UX</span></div>
        <div className="skill-card"><FaGitAlt /><span>GitHub</span></div>
      </div>
    </section>
  );
};

export default Skills;
