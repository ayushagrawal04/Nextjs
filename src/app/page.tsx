import Navbar from "../../components/Navbar"
import Hero from "../../components/Hero"
import DigitalGrowth from "../../components/DigitalGrowth"
import FastDelivery from "../../components/FastDelivery"
import EngagementModels from "../../components/EngagementModels"
import PartnersReview from "../../components/PartnersReview"
import CTA from "../../components/CTA"
import Footer from "../../components/Footer"
export default function Home(){
  return (
    <main className="min-h-screen bg-[#f8f8f5] bg-[radial-gradient(#cfcfcf_1px,transparent_1px)] [background-size:24px_24px] text-black">
      <Navbar />
      <Hero />
      <DigitalGrowth />
      <FastDelivery />
      <EngagementModels />
      <PartnersReview />
      <CTA />
      <Footer />
      
    </main>
  )
}