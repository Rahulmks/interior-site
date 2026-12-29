// ============================================
// Contact Page - Spaciq Interiors
// Contact form with Name and Phone fields,
// plus business contact details.
// ============================================

import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import ArchPhoto from "../components/ArchPhoto";
import { siteConfig } from "../constants/siteConfig";

interface ContactFormData {
  name: string
  email: string
  phone: string
  service: string
  budget: string
  message: string
}

const initialFormData: ContactFormData = {
  name: "", email: "", phone: "", service: "", budget: "", message: "",
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData)
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sending) return
    setError("")
    setSending(true)
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      const result = await response.json()
      if (!response.ok || result.success !== true) throw new Error("Submission failed")
      setFormData(initialFormData)
      setSubmitted(true)
    } catch {
      setError("We couldn't send your enquiry. Please check your details and try again, or contact us by email.")
    } finally {
      setSending(false)
    }
  }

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
      <header className="page-header has-photo">
        <div className="container">
          <h1>Contact Us</h1>
          <p>
            Get in touch for a free design consultation. We'd love to hear
            from you.
          </p>
        </div>
        <ArchPhoto image="media-wall" />
      </header>

      {/* Contact Content */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div>
              {submitted ? (
                <article className="thank-you" role="status">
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
                      maxLength={120}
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
                      maxLength={32}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" value={formData.email}
                      onChange={handleChange} placeholder="Your email address" maxLength={254} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">Service (optional)</label>
                    <input id="service" name="service" value={formData.service}
                      onChange={handleChange} placeholder="Design service you're interested in" maxLength={120} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="budget">Budget (optional)</label>
                    <input id="budget" name="budget" value={formData.budget}
                      onChange={handleChange} placeholder="Your approximate budget" maxLength={120} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Message (optional)</label>
                    <textarea id="message" name="message" value={formData.message}
                      onChange={handleChange} placeholder="Tell us about your project" maxLength={4000} rows={4} />
                  </div>
                  {error && <p role="alert">{error}</p>}
                  <button type="submit" className="btn btn-primary" disabled={sending}>
                    {sending ? "Sending…" : "Send Message"}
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
