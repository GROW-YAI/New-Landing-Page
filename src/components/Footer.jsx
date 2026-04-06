function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-logo">
          <img src="assets/images/WhatsApp Image 2025-02-24 at 11.09.20 AM.jpeg" alt="Company Logo" />
        </div>

        <div className="footer-links">
          <ul>
            <li><a href="#hero">Home</a></li>
            <li><a href="#about">Company</a></li>
            <li><a href="#innovator-profile">Innovator</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-social">
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-linkedin"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Eric Yankey Innovations. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer