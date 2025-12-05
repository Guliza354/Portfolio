import "./Projects.css";

const Projects = () => {
  const projectList = [
    {
      name: "Movie",
      description: "Movie app built with React, fetching data from API.",
      link: "https://github.com/Guliza354/moviee",
    },
    {
      name: "Flowers",
      description: "A flower shop landing page with interactive UI.",
      link: "https://github.com/Guliza354/flowers",
    },
    {
      name: "Car",
      description: "Car dealership website using React and Bootstrap.",
      link: "https://github.com/Guliza354/car",
    },
    {
      name: "CRM",
      description: "Customer management system built with React and Redux.",
      link: "https://github.com/Guliza354/crm",
    },
    {
      name: "Portfolio",
      description: "My personal portfolio built with React and Tailwind.",
      link: "https://github.com/Guliza354/portfolio",
    },
    {
      name: "Landing Page",
      description: "Responsive landing page template with HTML, CSS, JS.",
      link: "https://github.com/Guliza354/landing-page",
    },
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projectList.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noreferrer">
              View
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
