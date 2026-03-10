import "./Home.module.css"
import SkilltaskHeader from "@/reusable_sections/Header"
import TheFutureBuiltToday from "./sections/TheFutureBuiltToday"
import HowTheExchangeWorks from "./sections/HowTheExchangeWorks"
import FeaturedPeerMentors from "./sections/FeaturedPeerMentors"
import LearningStackSpotlight from "./sections/LearningStackSpotlight"
import SuccessStories from "./sections/SuccessStories"
import JoinTheEcosystem from "./sections/JoinTheEcosystem"
import Footer from "@/reusable_sections/Footer"
 
export default function HomePage() {
 
  return (
    <div>
      <SkilltaskHeader />
      <TheFutureBuiltToday />
      <HowTheExchangeWorks />
      <FeaturedPeerMentors />
      <LearningStackSpotlight />
      <SuccessStories />
      <JoinTheEcosystem />
      <Footer />
    </div>
  )
}