// ============================================
// Home Page - Spaciq Interiors
// Landing page with hero, services overview,
// and call-to-action sections.
// ============================================

import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { siteConfig } from "../constants/siteConfig";
import "../styles/home.css";

// Service items for the overview grid
const services = [
  { title: "Full Home Interiors", description: "Complete end-to-end interior solutions designed to bring every room in your home together beautifully and functionally." },
  { title: "Modular Kitchens", description: "Custom kitchens thoughtfully designed for efficiency, organization, and everyday living." },
  { title: "Wardrobes", description: "Sliding, hinged, and walk-in wardrobe solutions tailored to your storage needs and style preferences." },
  { title: "Living Room Interiors", description: "TV units, feature walls, false ceilings, and thoughtfully designed spaces for gathering and relaxation." },
  { title: "Office Interiors", description: "Functional and inspiring workspaces designed to support productivity, collaboration, and growth." },
];

// Mouse position (-0.5 to 0.5) drives the hero's 3D tilt
function tilt(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", String((e.clientX - box.left) / box.width - 0.5));
  e.currentTarget.style.setProperty("--my", String((e.clientY - box.top) / box.height - 0.5));
}

function resetTilt(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.removeProperty("--mx");
  e.currentTarget.style.removeProperty("--my");
}

const Home: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Spaciq Interiors | Home Interiors in OMR Chennai</title>
        <meta
          name="description"
          content="Spaciq Interiors — premium home interior design services across OMR Chennai. Modular kitchens, wardrobes, living rooms, and full home interiors."
        />
      </Helmet>

      {/* Hero Section */}
      <section
        className="hero-section"
        onPointerMove={tilt}
        onPointerLeave={resetTilt}
      >
        <div className="container hero-grid">
          <div className="hero-content">
            <h1>Transform Your Space with {siteConfig.businessName}</h1>
            <p>
              Creating beautiful and functional interiors for homes, offices,
              and commercial spaces across Chennai's OMR corridor, thoughtfully
              designed around your needs and lifestyle.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Get Free Consultation
              </Link>
              <Link to="/projects" className="btn btn-outline-white btn-lg">
                View Our Work
              </Link>
            </div>
          </div>
          <div className="hero-stage">
            <figure className="hero-frame">
              <img
                src="/portfolio/media-wall.jpg"
                alt="Contemporary media wall with fluted wood panelling, illuminated shelving and marble finishes"
                width="738"
                height="1255"
                fetchPriority="high"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section services-overview">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>
              Comprehensive interior design solutions tailored to your needs,
              lifestyle, and budget.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article key={service.title} className="service-card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
          <div className="text-center">
            <Link to="/services" className="services-link">
              View All Services &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>
            Book a free design consultation today and let us help you create
            the home of your dreams.
          </p>
          <Link to="/contact" className="btn btn-outline-white btn-lg">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
