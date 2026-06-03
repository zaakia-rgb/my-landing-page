
function FeatureCard({ title, description }) {
  return (
    <div style={styles.card}>

      
      <div style={styles.imgBox}></div>

      
      <h3 style={styles.title}>{title}</h3>
      <p style={styles.desc}>{description}</p>
      <a href="#" style={styles.link}>Lorem ispum →</a>

    </div>
  )
}


const cards = [
  {
    title: "Lorem Ipsum",
    description: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's"
  },
  {
    title: "Lorem Ipsum",
    description: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's"
  },
  {
    title: "Lorem Ipsum",
    description: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's"
  }
]

function Features() {
  return (
    <section style={styles.section}>

      
      <h2 style={styles.heading}>Lorem Ispum</h2>

      <div style={styles.grid}>
        {cards.map((card, index) => (
          <FeatureCard
            key={index}
            title={card.title}
            description={card.description}
          />
        ))}
      </div>

    </section>
  )
}

const styles = {
  section: {
    padding: '80px 80px',
    background: '#fff',
    textAlign: 'center'
  },
  heading: {
    fontSize: '32px',
    fontWeight: '700',
    marginBottom: '48px',
    color: '#1a1a1a'
  },
  grid: {
    display: 'grid',
    
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '32px'
  },
  card: {
    textAlign: 'left',
    padding: '0 0 16px',
  },
  imgBox: {
    width: '100%',
    height: '200px',
    background: '#d0d0d0',   
    borderRadius: '8px',
    marginBottom: '16px'
  },
  title: {
    fontSize: '18px',
    fontWeight: '700',
    marginBottom: '8px',
    color: '#1a1a1a'
  },
  desc: {
    fontSize: '14px',
    color: '#666',
    lineHeight: 1.7,
    marginBottom: '12px'
  },
  link: {
    fontSize: '13px',
    color: '#E8957A',
    textDecoration: 'none',
    fontWeight: '600'
  }
}

export default Features