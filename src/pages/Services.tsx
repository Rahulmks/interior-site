// ============================================
// Services Page - Spaciq Interiors
// Lists all interior design services offered.
// ============================================

import React from "react";
import { Helmet } from "react-helmet-async";

interface Service {
  title: string;
  description: string;
}

const services: Service[] = [
  {
    title: "Full Home Interiors",
    description:
      "End-to-end interior design for your entire home — living room, bedroom, kitchen, and more.",
  },
  {
    title: "Modular Kitchen",
    description:
      "Custom modular kitchens designed for efficiency, style, and durability.",
  },
  {
    title: "Wardrobes",
    description:
      "Sliding, hinged, and walk-in wardrobe solutions tailored to your space.",
  },
  {
    title: "Living Room Interiors",
    description:
      "TV units, sofa arrangements, false ceilings, and accent walls for your living area.",
  },
  {
    title: "Bedroom Interiors",
    description:
      "Cozy and functional bedroom designs with custom storage and lighting.",
  },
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
      <header className="page-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>
            Comprehensive interior design solutions for every room in your
            home.
          </p>
        </div>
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
