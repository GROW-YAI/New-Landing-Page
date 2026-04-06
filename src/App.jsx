import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import InnovatorProfile from './components/InnovatorProfile'
import Products from './components/Products'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section')
      const navLinks = document.querySelectorAll('nav a')

      let current = ''

      sections.forEach((section) => {
        const sectionTop = section.offsetTop
        const sectionHeight = section.clientHeight
        if (window.pageYOffset >= sectionTop - 50) {
          current = section.getAttribute('id')
        }
      })

      setActiveSection(current)

      navLinks.forEach((link) => {
        link.classList.remove('active')
        if (link.getAttribute('href')?.includes(current)) {
          link.classList.add('active')
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <InnovatorProfile />
      <Products />
      <Contact />
      <Footer />
    </>
  )
}

export default App