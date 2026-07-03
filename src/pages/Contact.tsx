// ============================================
// Contact Page - Spaciq Interiors
// Contact form with Name and Phone fields,
// plus business contact details.
// ============================================

import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { siteConfig } from "../constants/siteConfig";

// TypeScript types for form state
interface ContactFormData {
  name: string;
  phone: string;
}

const initialFormData: ContactFormData = {
  name: "",
  phone: "",
};

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Handle input change with typed event
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    // TODO: Integrate with backend or email service
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData(initialFormData);
  };

  return (
    <>
      <Helmet>
        <title>Contact Spaciq Interiors</title>
        <meta
          name="description"
          content="Get in touch with Spaciq Interiors for a free consultation. Call, WhatsApp, or fill out our contact form."
        />
      </Helmet>

      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>
            Get in touch for a free design consultation. We'd love to hear
            from you.
          </p>
        </div>
      </header>

      {/* Contact Content */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div>
              {submitted ? (
                <article className="thank-you">
                  <h2>Thank You!</h2>
                  <p>
                    We've received your details and will get back to you
                    shortly.
                  </p>
                </article>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Your phone number"
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact Details */}
            <div className="contact-details">
              <h2>Other Ways to Reach Us</h2>
              <ul>
                <li>
                  <strong>Phone</strong>
                  <a href={`tel:${siteConfig.phoneNumber}`}>
                    {siteConfig.phoneNumber}
                  </a>
                </li>
                <li>
                  <strong>WhatsApp</strong>
                  <a
                    href={siteConfig.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat with us
                  </a>
                </li>
                <li>
                  <strong>Email</strong>
                  <a href={`mailto:${siteConfig.email}`}>
                    {siteConfig.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
