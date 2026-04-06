import { useState } from 'react'

function InnovatorProfile() {
  const [showMore, setShowMore] = useState(false)

  const toggleMore = () => {
    setShowMore(!showMore)
  }

  return (
    <section id="innovator-profile">
      <h2>INNOVATOR'S PROFILE</h2>
      <div className="profile-container">
        {/* Innovator's Image */}
        <div className="profile-image">
          <img src="assets/images/Eric Yankey.jpeg" alt="Eric Yankey" />
        </div>

        {/* Separator Line */}
        <div className="separator"></div>

        {/* Innovator's Description */}
        <div className="profile-details">
          <h3>Eric Yankey</h3>
          <p>
            A male entrepreneur from Berekum West, Bono Region who has developed an
            innovative solution in the Agricultural sector to address the issue of post-harvest
            waste in the cashew industry.
            {showMore && (
              <span>
                {' '}
                Cashew apples are typically left to go to waste in
                many African cashew-producing countries due to factors like limited knowledge,
                perishability, and lack of processing initiatives.
              </span>
            )}
          </p>
          <button id="view-more-btn" onClick={toggleMore}>
            {showMore ? 'View Less' : 'View More'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default InnovatorProfile