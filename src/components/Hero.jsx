function Hero() {
  return (
    <section style={styles.section}>

    
      <div style={styles.left}>
        <p style={styles.topText}>Lorem ispum is a simply</p>
        <h1 style={styles.heading}>
          Lorem Ispum is a Simply Dummy Text
        </h1>
        <button style={styles.btn}>Lorem ispum lorem</button>
      </div>

      
      <div style={styles.right}>
        <div style={styles.imagePlaceholder}></div>
      </div>

    </section>
  )
}

const styles = {
  section: {
    display: 'flex',          
    alignItems: 'center',    
    padding: '60px 80px',
    background: '#e8f5f5',    
    gap: '40px',
    minHeight: '420px'
  },
  left: {
    flex: 1                   
  },
  topText: {
    fontSize: '14px',
    color: '#555',
    marginBottom: '16px'
  },
  heading: {
    fontSize: '42px',
    fontWeight: '800',
    lineHeight: 1.2,
    marginBottom: '28px',
    color: '#1a1a1a'
  },
  btn: {
    padding: '12px 28px',
    background: '#E8957A',    
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '15px',
    cursor: 'pointer'
  },
  right: {
    flex: 1                   
  },
  imagePlaceholder: {
    width: '100%',
    height: '300px',
    background: '#1a1a1a',    
    borderRadius: '8px'
  }
}

export default Hero