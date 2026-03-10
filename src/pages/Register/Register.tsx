import "./Register.module.css"
import SkilltaskHeader from "@/reusable_sections/Header"
import StartYourJourney from "./sections/StartYourJourney"
import WhyExchangeSkills from "./sections/WhyExchangeSkills"
import Footer from "@/reusable_sections/Footer"
 
export default function RegisterPage() {
 
  return (
    <div>
      <SkilltaskHeader />
      <StartYourJourney />
      <WhyExchangeSkills />
      <Footer />
    </div>
  )
}