import "./ContactPage.css";

function ContactPage() {
  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p className="contact-sub">
        We’d love to hear from you. Fill out the form and we’ll get back soon.
      </p>

      <div className="contact-container">
        {/* LEFT INFO */}
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p>📍 Chennai, Tamil Nadu</p>
          <p>📧 support@dressstore.com</p>
          <p>📞 +91 98765 43210</p>
          <p>⏰ Mon – Sat : 9AM – 7PM</p>
        </div>

        {/* RIGHT FORM */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" />
          <textarea placeholder="Your Message" rows="5"></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default ContactPage;
