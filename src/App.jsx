import './App.css'
import Header from './components/header.jsx'
import Footer from './components/footer.jsx'
import Hero from './components/hero.jsx'
import Example from './components/example.jsx'
import Faq from './components/faq.jsx'
import About from './components/about.jsx'
import Testimonial from './components/testimonial.jsx'




function App() {
  

  return (
    <div className='bg-gray-300'>
      <Header />
      <Hero/>
      <Example/>
      <About/>
      <Testimonial/>
      <Faq/>
      <Footer />
    </div>
  )
}

export default App
