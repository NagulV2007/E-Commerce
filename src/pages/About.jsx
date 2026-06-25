function About() {
  return (
    <div className="container">
      <div className="page-header">
        <h1 style={{ textAlign: "center" }}>About Us</h1>
      </div>
      
      <div className="page-content" style={{ padding: "40px", maxWidth: "800px", margin: "0 auto 60px" }}>
        <h2 style={{ marginBottom: "20px" }}>Our Story</h2>
        <p style={{ marginBottom: "16px" }}>
          Founded in 2024, Nagul Store started with a simple vision — to create
          a platform where technology enthusiasts can find authentic, high-quality
          electronics at fair prices. What began as a small passion project has
          grown into a trusted destination for thousands of customers across India.
        </p>
        <p style={{ marginBottom: "32px" }}>
          We partner directly with leading brands to eliminate middlemen and pass
          the savings to you. Every product on our platform goes through rigorous
          quality checks to ensure you get nothing but the best.
        </p>

        <h2 style={{ marginBottom: "20px" }}>Our Values</h2>
        <ul style={{ paddingLeft: "20px" }}>
          <li style={{ marginBottom: "10px" }}><strong>Innovation:</strong> Always ahead with the latest tech</li>
          <li style={{ marginBottom: "10px" }}><strong>Quality:</strong> Only genuine, premium products</li>
          <li style={{ marginBottom: "10px" }}><strong>Trust:</strong> Transparent pricing, no hidden costs</li>
          <li style={{ marginBottom: "10px" }}><strong>Speed:</strong> Lightning-fast delivery nationwide</li>
        </ul>
      </div>
    </div>
  );
}

export default About;