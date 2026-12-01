import { TESTIMONIALS } from '../data/siteData'

function TestimonialsSection() {
  return (
    <section className="testimonials-section" aria-label="Student, parent, and client reviews">
      <div className="container">
        <div className="section-header-row" style={{ marginBottom: '24px' }}>
          <div>
            <h2>Feedback from Students, Parents &amp; Studio Clients</h2>
            <p className="section-subheading">
              Trusted locally in Smart for practical computer training and creative media services.
            </p>
          </div>
        </div>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <article key={item.id} className="testimonial-card">
              <div className="testimonial-stars" aria-label={`${item.rating} out of 5 stars`}>
                {'★'.repeat(item.rating)}
              </div>
              <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
              <div className="testimonial-author">
                <span
                  className="testimonial-avatar"
                  style={{ backgroundColor: item.avatarBg }}
                  aria-hidden="true"
                >
                  {item.initials}
                </span>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
