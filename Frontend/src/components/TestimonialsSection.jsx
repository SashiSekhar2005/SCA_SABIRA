import { TESTIMONIALS } from '../data/siteData'

function TestimonialsSection() {
  const scrollingItems = [...TESTIMONIALS, ...TESTIMONIALS]

  return (
    <section className="testimonials-section" aria-label="Student, parent, and client reviews">
      <div className="container">
        <div className="section-header-row" style={{ marginBottom: '24px' }}>
          <div>
            <span className="section-tag-blue">Testimonials</span>
            <h2 className="section-heading">What Students, Parents &amp; Clients Say</h2>
            <p className="section-subheading">
              Trusted across Sabira &amp; nearby areas for practical computer training and creative studio work.
            </p>
          </div>
        </div>
      </div>

      <div className="testimonials-marquee-outer">
        <div className="testimonials-marquee-track">
          {scrollingItems.map((item, idx) => (
            <article key={`${item.id}-${idx}`} className="testimonial-card testimonial-slide-card">
              <div className="testimonial-stars" aria-label={`${item.rating} out of 5 stars`}>
                {'★'.repeat(item.rating)}
              </div>
              <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
              <div className="testimonial-author">
                <img
                  src={item.photo}
                  alt={item.name}
                  className="testimonial-photo-avatar"
                  loading="lazy"
                />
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
