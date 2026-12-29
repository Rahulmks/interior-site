// ============================================
// Services Page - Spaciq Interiors
// Lists all interior design services offered.
// ============================================

import React from "react";
import { Helmet } from "react-helmet-async";
import ArchPhoto from "../components/ArchPhoto";

interface Service {
  title: string;
  description: string;
}

const services: Service[] = [
  { title: "Full Home Interiors", description: "Complete end-to-end interior solutions designed to bring every room in your home together beautifully and functionally." },
  { title: "Modular Kitchens", description: "Custom kitchens thoughtfully designed for efficiency, organization, and everyday living." },
  { title: "Wardrobes", description: "Sliding, hinged, and walk-in wardrobe solutions tailored to your storage needs and style preferences." },
  { title: "Living Room Interiors", description: "TV units, feature walls, false ceilings, and thoughtfully designed spaces for gathering and relaxation." },
  { title: "Office Interiors", description: "Functional and inspiring workspaces designed to support productivity, collaboration, and growth." },
];

const Services: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Interior Design Services in OMR Chennai</title>
        <meta
          name="description"
          content="Explore our interior design services — modular kitchens, wardrobes, full home interiors, and more in OMR Chennai."
        />
      </Helmet>

      {/* Page Header */}
      <header className="page-header has-photo">
        <div className="container">
          <h1>Our Services</h1>
          <p>
            Comprehensive interior design solutions tailored to your needs,
            lifestyle, and budget.
          </p>
        </div>
        <ArchPhoto image="media-wall" />
      </header>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          <div className="services-grid">
            {services.map((service) => (
              <article key={service.title} className="service-card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
