import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Arcade from './components/Arcade.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Scene3D from './components/Scene3D.jsx'
import DevConsole from './components/DevConsole.jsx'
import DevModeProvider from './components/DevModeProvider.jsx'

function App() {
  return (
    <DevModeProvider>
      <Scene3D />
      <div className="min-h-screen">
        <Nav />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Arcade />
          <Contact />
        </main>
        <Footer />
      </div>
      <DevConsole />
    </DevModeProvider>
  )
}

export default App
