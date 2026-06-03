function ContactItem({ icon, title, description }) {
  return (
    <div style={styles.contactItem}>

      
      <div style={styles.iconBox}>
        <span style={styles.icon}>{icon}</span>
      </div>

      <h4 style={styles.contactTitle}>{title}</h4>
      <p style={styles.contactDesc}>{description}</p>

    </div>
  )
}

function Footer() {
  return (
    <footer>

      
      <div style={styles.contactRow}>
        <ContactItem
          icon="📞"
          title="123-456-7890"
          description="Lorem ispum is simply dummy text"
        />
        <ContactItem
          icon="✉️"
          title="Info@loremispum.com"
          description="Lorem ispum is simply dummy text"
        />
        <ContactItem
          icon="📍"
          title="Lorem Ipsum"
          description="Lorem ispum is simply dummy text"
        />
      </div>

      
      <div style={styles.linksRow}>

        <div style={styles.col}>
          <h4 style={styles.colTitle}>Lorem ispum</h4>
          <ul style={styles.list}>
            <li><a href="#" style={styles.link}>Lorem Ipsum</a></li>
            <li><a href="#" style={styles.link}>Lorem Ipsum</a></li>
            <li><a href="#" style={styles.link}>Lorem Ipsum</a></li>
            <li><a href="#" style={styles.link}>Lorem Ipsum</a></li>
            <li><a href="#" style={styles.link}>Lorem Ipsum</a></li>
          </ul>
        </div>

        <div style={styles.col}>
          <h4 style={styles.colTitle}>Lorem ispum</h4>
          <ul style={styles.list}>
            <li><a href="#" style={styles.link}>Lorem Ipsum</a></li>
            <li><a href="#" style={styles.link}>Lorem Ipsum</a></li>
            <li><a href="#" style={styles.link}>Lorem Ipsum</a></li>
            <li><a href="#" style={styles.link}>Lorem Ipsum</a></li>
          </ul>
        </div>

        <div style={styles.col}>
          <h4 style={styles.colTitle}>Lorem ispum</h4>
          <ul style={styles.list}>
            <li><a href="#" style={styles.link}>Lorem Ipsum</a></li>
            <li><a href="#" style={styles.link}>Lorem Ipsum</a></li>
            <li><a href="#" style={styles.link}>Lorem Ipsum</a></li>
          </ul>
        </div>

        <div style={styles.col}>
          <h4 style={styles.colTitle}>Lorem ispum</h4>
          <p style={styles.footerDesc}>
            Lorem Ipsum is simply dummy text of the
            printing and typesetting industry.
          </p>
        </div>

      </div>

      
      <div style={styles.bottomBar}>
        <p style={styles.copyright}>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>
      </div>

    </footer>
  )
}

const styles = {
 
  contactRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '24px',
    padding: '60px 80px',
    background: '#e8f5f5',
    textAlign: 'center'
  },
  contactItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px'
  },
  iconBox: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: '#E8957A',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  icon: {
    fontSize: '24px'
  },
  contactTitle: {
    fontSize: '16px',
    fontWeight: '700',
    margin: 0,
    color: '#1a1a1a'
  },
  contactDesc: {
    fontSize: '13px',
    color: '#666',
    margin: 0
  },

 
  linksRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: '40px',
    padding: '60px 80px',
    background: '#1a1a2e'
  },
  col: {},
  colTitle: {
    fontSize: '15px',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '16px'
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  link: {
    textDecoration: 'none',
    color: '#aaa',
    fontSize: '14px'
  },
  footerDesc: {
    color: '#aaa',
    fontSize: '14px',
    lineHeight: 1.7
  },

 
  bottomBar: {
    background: '#12122a',
    padding: '20px 80px',
    textAlign: 'center'
  },
  copyright: {
    color: '#666',
    fontSize: '13px',
    margin: 0
  }
}

export default Footer