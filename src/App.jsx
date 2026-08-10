import Nav from './components/Nav'
import Hero from './components/Hero'
import Routine from './components/Routine'
import Ingredients from './components/Ingredients'
import Products from './components/Products'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-bg font-body text-ink antialiased">
      <Nav />
      <main>
        <Hero />
        <Routine />
        <Ingredients />
        <Products />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}

export default App
