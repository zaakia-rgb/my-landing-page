function BlogCard({ title, description }) {
  return (
    <div style={styles.card}>

    
      <div style={styles.imgBox}></div>

     
      <div style={styles.content}>
        <h3 style={styles.title}>{title}</h3>
        <p style={styles.desc}>{description}</p>
        <a href="#" style={styles.link}>Read More →</a>
      </div>

    </div>
  )
}

const posts = [
  {
    title: 'Lorem Ispum',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s.'
  },
  {
    title: 'Lorem Ispum',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s.'
  }
]

function Blog() {
  return (
    <section style={styles.section}>

      <h2 style={styles.heading}>Lorem Ispum</h2>

      <div style={styles.grid}>
        {posts.map((post, index) => (
          <BlogCard
            key={index}
            title={post.title}
            description={post.description}
          />
        ))}
      </div>

    
      <button style={styles.btn}>Lorem ispum is simply</button>

    </section>
  )
}

const styles = {
  section: {
    padding: '80px',
    background: '#fff',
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
    margin: '0 auto 48px'
  },
  card: {
    textAlign: 'left',
    borderRadius: '12px',
    overflow: 'hidden',       
    border: '1px solid #eee'
  },
  imgBox: {
    width: '100%',
    height: '220px',
    background: '#d0d0d0'
  },
  content: {
    padding: '24px'
  },
  title: {
    fontSize: '20px',
    fontWeight: '700',
    marginBottom: '12px',
    color: '#1a1a1a'
  },
  desc: {
    fontSize: '14px',
    color: '#666',
    lineHeight: 1.8,
    marginBottom: '16px'
  },
  link: {
    fontSize: '14px',
    color: '#E8957A',
    textDecoration: 'none',
    fontWeight: '600'
  },
  btn: {
    padding: '12px 32px',
    background: '#E8957A',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '15px',
    cursor: 'pointer'
  }
}

export default Blog