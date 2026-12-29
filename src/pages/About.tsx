// ============================================
// About Page - Spaciq Interiors
// Company overview, mission, and values.
// ============================================

import React from "react";
import { Helmet } from "react-helmet-async";
import ArchPhoto from "../components/ArchPhoto";
import { siteConfig } from "../constants/siteConfig";

const About: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>About Spaciq Interiors</title>
        <meta
          name="description"
          content="Learn about Spaciq Interiors — our mission, values, and commitment to quality interior design in OMR Chennai."
        />
      </Helmet>

      {/* Page Header */}
      <header className="page-header has-photo">
        <div className="container">
          <h1>About {siteConfig.businessName}</h1>
          <p>Designing spaces that inspire everyday living.</p>
        </div>
        <ArchPhoto image="bedroom-wardrobe" />
      </header>

      {/* Our Story */}
      <section className="section">
        <div className="container">
          <div className="content-section">
            <article>
              <h2>Your Space, Your Way</h2>
              <p>
                At {siteConfig.businessName}, we believe every space has the
                potential to enrich the way you live and work. By combining
                thoughtful design, quality craftsmanship, and sustainable
                practices, we create interiors that are functional, timeless,
                and uniquely yours. Every detail is carefully considered to
                transform your vision into a space you'll love for years to
                come.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Our Values</h2>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <h3>Quality First</h3>
              <p>We never compromise on materials or craftsmanship.</p>
            </div>
            <div className="value-card">
              <h3>Transparency</h3>
              <p>Clear pricing, honest timelines, no hidden costs.</p>
            </div>
            <div className="value-card">
              <h3>Customer Focus</h3>
              <p>Every design is tailored to your lifestyle and preferences.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Areas We Serve</h2>
          </div>
          <div className="areas-list">
            {siteConfig.serviceAreas.map((area) => (
              <span key={area} className="area-tag">
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
