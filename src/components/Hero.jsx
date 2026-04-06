import { useState, useEffect } from 'react'

function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const slides = [
    '/assets/images/cashew hero new.jpeg',
    '/assets/images/istockphoto-674956210-2048x2048.jpg'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [slides.length])

  return (
    <section id="hero">
      <div className="slider">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === currentIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url('${slide}')` }}
          />
        ))}
      </div>

      <div className="overlay">
        <div className="hero-content">
          <h1>Welcome to Monger Biotechnologies</h1>
          <p>
            An agric technology transforming agricultural waste into useful products and solutions.
          </p>
          <a href="#products" className="explore-btn">
            Explore More <span className="arrow"></span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero