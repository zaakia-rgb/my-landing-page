import { useState } from 'react'

function VideoSection() {
  
  const [playing, setPlaying] = useState(false)

  return (
    <section style={styles.section}>

      <div style={styles.videoBox}>

      
        {!playing && (
          <button
            style={styles.playBtn}
            onClick={() => setPlaying(true)}
          >
            ▶
          </button>
        )}

       
        {playing && (
          <p style={styles.playingText}>▶ Video Playing...</p>
        )}

      </div>

     
      <h2 style={styles.heading}>
        Lorem Ispum is a Simply Dummy Text
      </h2>
      <button style={styles.btn}>Lorem ispum</button>

    </section>
  )
}

const styles = {
  section: {
    padding: '80px',
    textAlign: 'center',
    background: '#fff'
  },
  videoBox: {
    width: '100%',
    maxWidth: '800px',
    height: '400px',
    background: '#1a1a1a',
    borderRadius: '12px',
    margin: '0 auto 40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  playBtn: {
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    background: '#E8957A',
    border: 'none',
    fontSize: '24px',
    color: '#fff',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  playingText: {
    color: '#fff',
    fontSize: '18px'
  },
  heading: {
    fontSize: '32px',
    fontWeight: '800',
    marginBottom: '20px',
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
  }
}

export default VideoSection