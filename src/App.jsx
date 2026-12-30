import { useEffect } from 'react';
import Intro from './components/Intro.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Certifications from './components/Certifications.jsx';
import Experience from './components/Experience.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Modals from './components/Modals.jsx';
import Chatbot from './components/Chatbot.jsx';

export default function App() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = './legacy.js';
    script.async = false;
    document.body.appendChild(script);

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function () {});
      });
    }
  }, []);

  return (
    <>
      <Intro />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <Experience />
      <Contact />
      <Footer />
      <Modals />
      <Chatbot />
    </>
  );
}