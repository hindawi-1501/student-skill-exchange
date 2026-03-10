import "./SkillDirectory.module.css"
import SkilltaskHeader from "@/reusable_sections/Header"
import FindYourFuture from "./sections/FindYourFuture"
import AvailableMentors from "./sections/AvailableMentors"
import Footer from "@/reusable_sections/Footer"
 
export default function SkillDirectoryPage() {
 
  return (
    <div>
      <SkilltaskHeader />
      <FindYourFuture />
      <AvailableMentors />
      <Footer />
    </div>
  )
}