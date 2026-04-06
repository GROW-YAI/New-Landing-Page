function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    alert('Message sent successfully!')
  }

  return (
    <section id="contact">
      <h2>CONTACT US</h2>

      <div className="contact-container">
        {/* Left Side: Contact Details */}
        <div className="contact-details">
          <p><strong>Email:</strong> mrericyankey@gmail.com</p>
          <p><strong>Phone:</strong> +233 540444227</p>
          <p><strong>Location:</strong> Accra, Ghana</p>

          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact