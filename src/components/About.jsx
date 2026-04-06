function About() {
  return (
    <section id="about">
      <div className="about-overlay">
        <h2 className="about-heading">About Us</h2>
        <p className="about-subtext">
          This innovative solution in the agricultural sector addresses post-harvest waste in the cashew industry. 
          In many African cashew-producing countries, cashew apples are often discarded due to factors such as limited awareness, 
          high perishability, and a lack of processing initiatives. By transforming these overlooked resources into valuable products, 
          this initiative reduces waste, promotes sustainability, and enhances the economic potential of the cashew industry.
        </p>

        {/* Media Section */}
        <div className="about-media">
          <video autoPlay muted loop className="about-video">
            <source src="./assets/images/Gen-3 Alpha Turbo 3074016697, Alcohol production, Cropped - Many Bottl, M 5.mp4" type="video/mp4" />
          </video>

          <img src="./assets/images/People Hero New.jpeg" alt="Cashew Processing" className="about-image" />
        </div>

        {/* About Section Container */}
        <div className="about-container">
          {/* Mission Box */}
          <div className="about-box">
            <h3>Our Mission</h3>
            <p>
              We transform agricultural waste, particularly cashew apples, into high-quality bioethanol—providing a sustainable and 
              cost-effective energy source while empowering farmers, reducing environmental impact, and driving industrial innovation 
              in Sub-Saharan Africa.
            </p>
          </div>

          {/* Vision Box */}
          <div className="about-box">
            <h3>Our Vision</h3>
            <p>
              To establish a globally recognized brand in bioethanol production, leading the Sub-Saharan African market by capturing 
              60% market share by 2034, while driving sustainability, reducing agricultural waste, and achieving a net income of 
              $10 million from the third year of operation.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About