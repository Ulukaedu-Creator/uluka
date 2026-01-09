import React from "react";
import "./ContactUs.css";
import OurPresenceMap from '../../Common/OurPresenceMap';


function ContactIntroSection() {
  return (
    <section className="contact-section contact-hero">
      <h1 className="contact-title">Contact Uluka</h1>
      <p className="contact-lead">
        Have a question about Uluka, government exam preparation, or future
        features? Reach out anytime. Your feedback shapes this platform.
      </p>
    </section>
  );
}

function ContactOptionsSection() {
  return (
    <section className="contact-section contact-options">
      <h2 className="section-title">How you can reach us</h2>
      <div className="contact-options-grid">
        <div className="contact-option-card email">
          <h3>Email</h3>
          <p>For support, suggestions, or collaboration.</p>
          <a href="mailto:hello@uluka.in" className="contact-link">
            hello@uluka.in
          </a>
        </div>

        <div className="contact-option-card whatsapp">
          <h3>WhatsApp</h3>
          <p>Join the doubt group for quick questions and updates.</p>
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            Open WhatsApp
          </a>
        </div>

        <div className="contact-option-card telegram">
          <h3>Telegram</h3>
          <p>Get important exam updates and study reminders.</p>
          <a
            href="https://t.me/uluka_channel"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            Open Telegram
          </a>
        </div>

        <div className="contact-option-card instagram">
          <h3>Instagram</h3>
          <p>Follow for tips, reels, and announcements.</p>
          <a
            href="https://instagram.com/uluka_official"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            Visit Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

function ContactFormSection() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your message! We will get back to you soon.");
  };

  const handleCancel = (e) => {
    e.preventDefault();
    (document.getElementById("contact-form") || {}).reset?.();
  };

  return (
    <section className="contact-section contact-form-elegant">
      <div className="contact-form-shell">
        <div className="contact-form-copy">
          <h2>Write to us</h2>
          <p>
            Share your doubts, feedback, or ideas for Uluka. Every message
            helps make this platform better for future aspirants.
          </p>
        </div>

        <form
          id="contact-form"
          className="contact-form-elegant-card"
          onSubmit={handleSubmit}
        >
          <div className="form-field">
            <input type="text" placeholder="Your name" required />
          </div>
          <div className="form-field">
            <input type="email" placeholder="Email address" required />
          </div>
          <div className="form-field">
            <textarea
              rows="4"
              placeholder="Your message"
              required
            />
          </div>

          <div className="contact-form-actions">
            <button type="submit" className="btn-send-soft">
              Send message
            </button>
            <button className="btn-cancel-soft" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}


function ContactAddressSection() {
  return (
  <section className="contact-section contact-address">
    <OurPresenceMap />
  </section>
);
}

function ContactUs() {
  return (
    <div className="contact-page">
      <ContactIntroSection />
      <ContactOptionsSection />
      <ContactFormSection />
      <ContactAddressSection />
    </div>
  );
}

export default ContactUs;
