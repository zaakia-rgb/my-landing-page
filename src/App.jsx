import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import TwoColumn from "./components/TwoColumn"
import Features from "./components/Features"
import VideoSection from "./components/VideoSection"
import Testimonials from "./components/Testimonials"
import Blog from "./components/Blog"
import Footer from "./components/Footer"

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <TwoColumn reverse={false} />
      <TwoColumn reverse={true} />
      <Features />
      <VideoSection />
      <Testimonials />
      <Blog />
      <Footer />
    </div>
  )
}

export default App