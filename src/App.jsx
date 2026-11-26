import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Calculator from './components/Calculator.jsx'
import { Why, Steps, Rooms, Faq, Contacts, Footer, MobileBar } from './components/Sections.jsx'
import { useReveal } from './motion.js'

export default function App() {
  useReveal()
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Calculator />
        <Why />
        <Steps />
        <Rooms />
        <Faq />
        <Contacts />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
