// ============================================
// How It Works Page - Spaciq Interiors
// Explains the interior design process
// from consultation to handover.
// ============================================

import React from "react";
import { Helmet } from "react-helmet-async";

interface Step {
  step: number;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    step: 1,
    title: "Book a Consultation",
    description:
      "Get in touch with us for a free consultation. We discuss your requirements, budget, and timeline.",
  },
  {
    step: 2,
    title: "Design & Planning",
    description:
      "Our designers create detailed 3D layouts and material selections tailored to your space.",
  },
  {
    step: 3,
    title: "Quotation & Approval",
    description:
      "Receive a transparent quotation. Once approved, we begin production and procurement.",
  },
  {
    step: 4,
    title: "Execution & Installation",
    description:
      "Our skilled team handles everything — from manufacturing to on-site installation.",
  },
  {
    step: 5,
    title: "Final Walkthrough & Handover",
    description:
      "We do a thorough quality check and hand over your beautifully designed space.",
  },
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
      <header className="page-header">
        <div className="container">
          <h1>How It Works</h1>
          <p>
            Our simple 5-step process makes interior design hassle-free.
          </p>
        </div>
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
