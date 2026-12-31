import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';

import Navbar from './Components/Navbar.jsx';
import Hero from './Components/Hero.jsx';
import Services from './Components/Services.jsx';
import About from './Components/About.jsx';
import Contact from './Components/Contact.jsx';
import Footer from './Components/Footer.jsx';
import NewPosts from './Components/NewPosts.jsx';

import OneBedroom from './pages/OneBedroom.jsx';
import TwoBedroom from './pages/TwoBedroom.jsx';
import ThreeBedroom from './pages/ThreeBedroom.jsx';
import Properties from './Pages/Properties.jsx';

function ScrollManager() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    if (state?.scrollTo) {
      setTimeout(() => {
        document.getElementById(state.scrollTo)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, state]);

  return null;
}

function HomePage() {
  return (
    <>
      <Hero />
      <NewPosts />
      <Properties />
      <Services />
      <About />
      <Contact />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ScrollManager />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/one-bedroom" element={<OneBedroom />} />
            <Route path="/two-bedroom" element={<TwoBedroom />} />
            <Route path="/three-bedroom" element={<ThreeBedroom />} />
          </Routes>
        </main>
        <Footer />
      </LanguageProvider>
    </BrowserRouter>
  );
}