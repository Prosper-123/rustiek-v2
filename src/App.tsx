import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Rooms } from './pages/Rooms';
import { Bar } from './pages/Bar';
import { Restaurant } from './pages/Restaurant';
import { Gallery } from './pages/Gallery';
import { Activities } from './pages/Activities';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Packages } from './pages/Packages';
import BookingForm from './components/BookingForm';
import BookNow from './pages/BookNow';

function App() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://embed.tawk.to/6804fadf6d34aa190b055722/1ip9n7v86';
    script.async = true;
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    document.body.appendChild(script);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navigation />
        <main className="pt-20 flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/book-now" element={<BookNow />} />
            <Route path="/bar" element={<Bar />} />
            <Route path="/restaurant" element={<Restaurant />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/book" element={<BookingForm />} /> {/* ✅ Added this line */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;