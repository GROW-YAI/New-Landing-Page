import { useState } from 'react'

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('hero')

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const handleLinkClick = (sectionId) => {
    setActiveLink(sectionId)
    setMobileMenuOpen(false)
  }

  return (
    <nav>
      <img id="logo" src="assets/images/WhatsApp Image 2025-02-24 at 11.09.20 AM.jpeg" alt="logo" />

      {/* Mobile menu button */}
      <div className="mobile-menu" onClick={toggleMobileMenu}>☰</div>

      {/* Navigation Links */}
      <div id="nav-links" className={mobileMenuOpen ? 'active' : ''}>
        <ul>
          <li><a href="#hero" className={activeLink === 'hero' ? 'active' : ''} onClick={() => handleLinkClick('hero')}>Home</a></li>
          <li><a href="#about" className={activeLink === 'about' ? 'active' : ''} onClick={() => handleLinkClick('about')}>Company</a></li>
          <li><a href="#innovator-profile" className={activeLink === 'innovator-profile' ? 'active' : ''} onClick={() => handleLinkClick('innovator-profile')}>Innovator</a></li>
          <li><a href="#products" className={activeLink === 'products' ? 'active' : ''} onClick={() => handleLinkClick('products')}>Products</a></li>
          <li><a href="#contact" className={activeLink === 'contact' ? 'active' : ''} onClick={() => handleLinkClick('contact')}>Contact</a></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar