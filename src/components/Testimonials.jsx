
function TestimonialCard({ name, review, stars }) {
  return (
    <div style={styles.card}>

      <div style={styles.top}>
        <div style={styles.avatar}></div>
        <div>
          <h4 style={styles.name}>{name}</h4>
         
          <p style={styles.stars}>{'⭐'.repeat(stars)}</p>
        </div>
      </div>

      {/* Review text */}
      <p style={styles.review}>{review}</p>

    </div>
  )
}


const reviews = [
  {
    name: 'Lorem Ipsum',
    stars: 5,
    review: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley.'
  },
  {
    name: 'Lorem Ipsum',
    stars: 4,
    review: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley.'
  }
]

function Testimonials() {
  return (
    <section style={styles.section}>

      <h2 style={styles.heading}>Lorem Ispum</h2>

      <div style={styles.grid}>
        {reviews.map((review, index) => (
          <TestimonialCard
            key={index}
            name={review.name}
            stars={review.stars}
            review={review.review}
          />
        ))}
      </div>

    </section>
  )
}

const styles = {
  section: {
    padding: '80px',
    background: '#f9f4f0',   
    textAlign: 'center'
  },
  heading: {
    fontSize: '32px',
    fontWeight: '800',
    marginBottom: '48px',
    color: '#1a1a1a'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '32px',
    maxWidth: '900px',
    margin: '0 auto'
  },
  card: {
    background: '#fff',
    borderRadius: '12px',
    padding: '28px',
    textAlign: 'left',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
  },
  top: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '16px'
  },
  avatar: {
    width: '52px',
    height: '52px',
    borderRadius: '50%',      
    background: '#d0d0d0'    
  },
  name: {
    fontSize: '16px',
    fontWeight: '600',
    margin: '0 0 4px',
    color: '#1a1a1a'
  },
  stars: {
    margin: 0,
    fontSize: '14px'
  },
  review: {
    fontSize: '14px',
    color: '#666',
    lineHeight: 1.8,
    margin: 0
  }
}

export default Testimonials