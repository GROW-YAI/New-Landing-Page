function Products() {
  return (
    <section id="products">
      <h2 className="section-title">OUR PRODUCTS</h2>

      {/* Ethanol Section */}
      <div className="product-category">
        <h3 className="category-title">Econol</h3>
        <p className="category-description">
          Eco-friendly ethanol derived from cashew apples, available in various sizes.
        </p>

        <div className="product-grid">
          <div className="product-card">
            <img src="assets/images/New One Litre.jpeg" alt="1L Ethanol" />
            <h4>1 Litre</h4>
          </div>
          <div className="product-card">
            <img src="assets/images/5 litres.jpeg" alt="2L Ethanol" />
            <h4>2 Litres</h4>
          </div>
          <div className="product-card">
            <img src="assets/images/gallon.jpeg" alt="20L Ethanol" />
            <h4>20 Litres</h4>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Products