// ============================================
// Projects Page - Spaciq Interiors
// Displays a grid of completed project
// placeholders.
// ============================================

import React from "react";
import { Helmet } from "react-helmet-async";

interface Project {
  id: number;
  title: string;
  location: string;
  type: string;
}

const projects: Project[] = [
  { id: 1, title: "Modern 2BHK Apartment", location: "Kelambakkam", type: "Full Home" },
  { id: 2, title: "Modular Kitchen Design", location: "Navalur", type: "Kitchen" },
  { id: 3, title: "Premium 3BHK Villa", location: "Siruseri", type: "Full Home" },
  { id: 4, title: "Compact Studio Makeover", location: "Sholinganallur", type: "Full Home" },
  { id: 5, title: "Living Room Redesign", location: "Thoraipakkam", type: "Living Room" },
  { id: 6, title: "Master Bedroom Suite", location: "Perungudi", type: "Bedroom" },
];

const Projects: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Interior Design Projects in OMR Chennai</title>
        <meta
          name="description"
          content="Browse our completed interior design projects across OMR Chennai — apartments, villas, kitchens, and more."
        />
      </Helmet>

      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1>Our Projects</h1>
          <p>
            A showcase of our recently completed interior design projects.
          </p>
        </div>
      </header>

      {/* Project Grid */}
      <section className="section">
        <div className="container">
          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-image-placeholder">
                  Project Image Placeholder
                </div>
                <h3>{project.title}</h3>
                <p>
                  {project.location} &middot; {project.type}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
