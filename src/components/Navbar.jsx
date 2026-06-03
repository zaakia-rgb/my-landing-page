import { useState } from 'react'

function Navbar() {
  
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav style={styles.nav}>
      <h1 style={styles.logo}>Launchify</h1>

     
      <ul style={styles.links}>
        <li><a href="#" style={styles.link}>Home</a></li>
        <li><a href="#" style={styles.link}>Features</a></li>
        <li><a href="#" style={styles.link}>Pricing</a></li>
      </ul>

      
      <button style={styles.btn}>Get Started</button>

     
      <button
        style={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

     
      {menuOpen && (
        <ul style={styles.mobileMenu}>
          <li><a href="#" style={styles.mobileLink}>Home</a></li>
          <li><a href="#" style={styles.mobileLink}>Features</a></li>
          <li><a href="#" style={styles.mobileLink}>Pricing</a></li>
        </ul>
      )}
    </nav>
  )
}

const styles = {
  nav: {
    display: 'flex', alignItems: 'center',
    padding: '16px 40px', background: '#181616',
    borderBottom: '1px solid #1d1c1c', position: 'relative',
    flexWrap: 'wrap'
  },
  logo: { fontSize: '22px', fontWeight: '700', margin: 0, marginRight: 'auto' },
  links: { display: 'flex', gap: '28px', listStyle: 'none', margin: 0, padding: 0 },
  link: { textDecoration: 'none', color: '#444', fontSize: '15px' },
  btn: {
    marginLeft: '24px', padding: '8px 20px',
    background: '#6C63FF', color: '#fff',
    border: 'none', borderRadius: '8px',
    cursor: 'pointer', fontSize: '14px'
  },
  hamburger: {
    display: 'none', background: 'none',
    border: 'none', fontSize: '22px', cursor: 'pointer',
    marginLeft: 'auto'
  },
  mobileMenu: {
    width: '100%', listStyle: 'none',
    margin: '12px 0 0', padding: 0,
    display: 'flex', flexDirection: 'column', gap: '12px'
  },
  mobileLink: { textDecoration: 'none', color: '#444', fontSize: '16px' }
}

export default Navbar