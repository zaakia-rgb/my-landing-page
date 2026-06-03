
function TwoColumn({ reverse }) {
  return (
    <section style={{
      ...styles.section,
      
      background: reverse ? '#fff' : '#f9f9f9'
    }}>

     
      <div style={{
        ...styles.inner,
        flexDirection: reverse ? 'row-reverse' : 'row'
      }}>

        <div style={styles.textSide}>
          <h2 style={styles.heading}>
            Lorem Ispum is a Simply Dummy Text
          </h2>
          <p style={styles.para}>
            Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has been the industry's
            standard dummy text ever since the 1500s, when an unknown
            printer took a galley of type and scrambled it to make a
            type specimen book.
          </p>
          <button style={styles.btn}>Lorem ispum lorem</button>
        </div>

        
        <div style={styles.imgSide}>
          <div style={styles.imgBox}></div>
        </div>

      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: '80px',
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    gap: '60px',
    maxWidth: '1100px',
    margin: '0 auto'
  },
  textSide: {
    flex: 1
  },
  heading: {
    fontSize: '36px',
    fontWeight: '800',
    lineHeight: 1.2,
    marginBottom: '20px',
    color: '#1a1a1a'
  },
  para: {
    fontSize: '15px',
    color: '#555',
    lineHeight: 1.8,
    marginBottom: '28px'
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
  imgSide: {
    flex: 1
  },
  imgBox: {
    width: '100%',
    height: '320px',
    background: '#1a1a1a',
    borderRadius: '8px'
  }
}

export default TwoColumn