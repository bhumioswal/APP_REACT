function Contact() {
  return (
    <section className="contact-section">
      
      <div className="contact-container">

        {/* LEFT SIDE IMAGE */}
        <div className="contact-image"></div>

        {/* RIGHT SIDE FORM */}
        <div className="contact-form-box">
          <h1>Plan Your Next Journey ✈️</h1>
          <p>Let us help you create unforgettable memories.</p>

          <form className="contact-form">
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
            <textarea placeholder="Your Travel Plan"></textarea>
            <button type="submit">Send Inquiry</button>
          </form>
        </div>

      </div>

    </section>
  );
}

export default Contact;