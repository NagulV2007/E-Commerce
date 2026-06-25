function Contact() {
  return (
    <div className="container">
      <div className="page-header">
        <h1 style={{ textAlign: "center" }}>Contact Us</h1>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "40px", marginBottom: "60px" }}>
        <div className="page-content" style={{ padding: "40px" }}>
          <h2 style={{ marginBottom: "24px" }}>Get in Touch</h2>
          
          <div style={{ marginBottom: "20px" }}>
            <h4 style={{ marginBottom: "4px" }}>Email Us</h4>
            <p style={{ color: "var(--text-muted)" }}>support@nagulstore.com</p>
          </div>
          
          <div style={{ marginBottom: "20px" }}>
            <h4 style={{ marginBottom: "4px" }}>Call Us</h4>
            <p style={{ color: "var(--text-muted)" }}>+91 9500804325</p>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Mon - Fri, 9am - 6pm</p>
          </div>

          <div>
            <h4 style={{ marginBottom: "4px" }}>Visit Us</h4>
            <p style={{ color: "var(--text-muted)" }}>123 Tech Park, Phase 2</p>
            <p style={{ color: "var(--text-muted)" }}>Bangalore, Karnataka 560001</p>
          </div>
        </div>

        <div className="page-content" style={{ padding: "40px" }}>
          <h2 style={{ marginBottom: "24px" }}>Send a Message</h2>
          <form onSubmit={(e) => e.preventDefault()}>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>Name</label>
              <input 
                type="text" 
                style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "var(--radius-md)" }} 
                placeholder="Your Name" 
              />
            </div>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>Email</label>
              <input 
                type="email" 
                style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "var(--radius-md)" }} 
                placeholder="your@email.com" 
              />
            </div>
            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>Message</label>
              <textarea 
                style={{ width: "100%", padding: "10px", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", minHeight: "120px" }} 
                placeholder="How can we help?"
              ></textarea>
            </div>
            <button className="btn-primary" style={{ width: "100%" }}>Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;