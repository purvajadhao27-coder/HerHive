
import React, { useState } from "react";
import "./contact.css";

function Contact() {

  // Store all contact form values
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  // Store the success message
  const [successMessage, setSuccessMessage] = useState("");

  // Update the form whenever the user types
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    // Clear old success message when the user edits the form
    setSuccessMessage("");
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Display message after successful form validation
    setSuccessMessage("Thank you! Your message has been received.");

    // Clear the form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="contact-page">

      {/* Contact page heading */}
      <section className="contact-hero">
        <span>WE WOULD LOVE TO HEAR FROM YOU</span>
        <h1>Let's Talk!</h1>
        <p>Have a question? We are here to help.</p>
      </section>

      {/* Contact details and form */}
      <section className="contact-container">

        {/* Contact information */}
        <div className="contact-info">
          <h2>We're here to help.</h2>
          <p>
            Contact HerHive for questions about products
            or your shopping experience.
          </p>

          <h4><i className="bi bi-envelope"></i> Email</h4>
          <p>support@herhive.com</p>

          <h4><i className="bi bi-clock"></i> Working Hours</h4>
          <p>Monday - Saturday, 10 AM - 6 PM</p>
        </div>

        {/* Contact form */}
        <div className="contact-form-box">
          <h2>Send us a message</h2>

          <form onSubmit={handleSubmit}>

            {/* Name field */}
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            {/* Email field */}
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            {/* Subject field */}
            <label>Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="Enter subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            {/* Message field */}
            <label>Your Message</label>
            <textarea
              name="message"
              rows="5"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            {/* Submit button */}
            <button type="submit" className="contact-submit-btn">
              Send Message
            </button>

            {/* Show success message after submission */}
            {successMessage && (
              <p className="contact-success">
                {successMessage}
              </p>
            )}

          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;
