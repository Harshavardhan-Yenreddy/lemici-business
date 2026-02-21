import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ValueSection from './components/ValueSection'
import AssessmentTools from './components/AssessmentTools'
import IndustrySolutions from './components/IndustrySolutions'
import BusinessFunctions from './components/BusinessFunctions'
import CareersSection from './components/CareersSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen font-body">
      <Navbar />
      <main>
        <Hero />
        <ValueSection />
        <AssessmentTools />
        <IndustrySolutions />
        <BusinessFunctions />
        <CareersSection />
      </main>
      <Footer />
    </div>
  )
}
