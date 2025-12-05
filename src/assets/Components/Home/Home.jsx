import "./Home.css";
import { FaGithub, FaInstagram, FaTelegramPlane } from "react-icons/fa";

const Home = () => {
  return (
    <section id="home" className="home">
     
      <div className="home-text">
        <h2>Hi, I’m Guliza</h2>
        <h1>Frontend Developer</h1>
        <p>
          I create modern, responsive and beautiful web interfaces using React.
        </p>

        {/* Соцсети */}
        <div className="socials">
          <a href="https://github.com/Guliza354" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
          <a href="https://instagram.com/___u1an0vva_" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
          <a href="https://t.me/+996221217616" target="_blank" rel="noreferrer">
            <FaTelegramPlane />
          </a>
        </div>

        <div className="home-buttons">
          <a href="#projects" className="btn primary">View Projects</a>
          <a href="#contacts" className="btn outline">Contact Me</a>
        </div>
      </div>

      <div className="home-image glow">
        <img src="/me.png" alt="My photo" />
      </div>
    </section>
  );
};

export default Home;
