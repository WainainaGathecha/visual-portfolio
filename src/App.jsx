import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Services from './sections/Services';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';

export default function App() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Services />
        <Testimonials />
        <About />
        <Contact />
        
      </main>
      <Footer/>
    </div>
  );
}