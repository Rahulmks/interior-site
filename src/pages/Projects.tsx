import { Helmet } from "react-helmet-async";
import "../styles/projects.css";

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
}

const projects: Project[] = [
  {
    id: "media-wall",
    title: "Illuminated Media Wall",
    category: "TV Units",
    image: "media-wall.jpg",
    imageAlt: "Backlit marble-look TV panel with timber slats and integrated display cabinetry",
  },
  {
    id: "display-shelving",
    title: "Display Shelving & Storage",
    category: "Storage & Shelving",
    image: "display-shelving.jpg",
    imageAlt: "Wooden corner display shelves above a glass-front storage cabinet",
  },
  {
    id: "bedroom-wardrobe",
    title: "Geometric Bedroom Wardrobe",
    category: "Wardrobes",
    image: "bedroom-wardrobe.jpg",
    imageAlt: "Pink and white bedroom wardrobe with geometric gold detailing and overhead storage",
  },
];

function Projects() {
  return (
    <>
      <Helmet>
        <title>Interior Design Projects | Spaciq Interiors</title>
        <meta
          name="description"
          content="Explore Spaciq Interiors' wardrobe, storage, shelving and TV unit designs."
        />
      </Helmet>

      <header className="page-header">
        <div className="container">
          <h1>Our Work</h1>
          <p>Explore our collection of interior design projects.</p>
        </div>
      </header>

      <section className="section" aria-label="Interior design projects">
        <div className="container">
          <div className="project-grid">
            {projects.map((project) => {
              const imageUrl = `${import.meta.env.BASE_URL}portfolio/${project.image}`;
              return (
                <article key={project.id} className="project-card">
                  <a className="project-image" href={imageUrl} target="_blank" rel="noreferrer" aria-label={`View full image of ${project.title}`}>
                    <img src={imageUrl} alt={project.imageAlt} loading="lazy" decoding="async" />
                  </a>
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default Projects;
