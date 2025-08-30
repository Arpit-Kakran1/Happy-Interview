import FeaturesSection from "./components/FeaturesSection "
import Footer from "./components/Footer"
import Header from "./components/Header"
import NewsletterSection from "./components/NewsletterSection"
import ReferralSection from "./components/ReferralSection"
import SubscriptionsSection from "./components/SubscriptionsSection "
import TestimonialsSection from "./components/TestimonialsSection "
import VideoProofSection from "./components/VideoProofSection"
import './style.css'
const App = () => {
  return (<>
    <Header />
    <VideoProofSection />
    <SubscriptionsSection />
    <FeaturesSection />
    <ReferralSection />
    <TestimonialsSection />
    <NewsletterSection />
    <Footer />
  </>

  )
}

export default App
