// ============================================
// How It Works Page - Spaciq Interiors
// Explains the interior design process
// from consultation to handover.
// ============================================

import React from "react";
import { Helmet } from "react-helmet-async";
import ArchPhoto from "../components/ArchPhoto";

interface Step {
  step: number;
  title: string;
  description: string;
}

const steps: Step[] = [
  { step: 1, title: "Consultation", description: "Understanding your space, requirements, lifestyle, and budget." },
  { step: 2, title: "Design & Planning", description: "Layouts and concepts are developed around your needs and how you use your space." },
  { step: 3, title: "Quotation & Material Selection", description: "Finalizing the design, materials, scope, timeline, and budget before execution begins." },
  { step: 4, title: "Execution & Installation", description: "Bringing the design to life with careful attention to quality and craftsmanship." },
  { step: 5, title: "Handover", description: "Final inspections, finishing touches, and delivering a space ready to be enjoyed." },
];

const HowItWorks: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Interior Design Process | Spaciq Interiors</title>
        <meta
          name="description"
          content="Learn how Spaciq Interiors works — from free consultation to final handover. Simple, transparent interior design process."
        />
      </Helmet>

      {/* Page Header */}
      <header className="page-header has-photo">
        <div className="container">
          <h1>How It Works</h1>
          <p>
            Our simple 5-step process makes interior design hassle-free.
          </p>
        </div>
        <ArchPhoto image="display-shelving" />
      </header>

      {/* Steps */}
      <section className="section">
        <div className="container">
          <div className="steps-list">
            {steps.map((item) => (
              <article key={item.step} className="step-card">
                <div className="step-number">{item.step}</div>
                <div className="step-content">
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;
