import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Highlights from './components/Highlights';
import Featured from './components/Featured';
import FullMenu from './components/FullMenu';
import Specialties from './components/Specialties';
import Gallery from './components/Gallery';
import Events from './components/Events';
import Reviews from './components/Reviews';
import ContactInfo from './components/ContactInfo';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  return (
    <div className="min-h-screen bg-parchment text-ink font-body antialiased selection:bg-gold/25 selection:text-ink">
      <Navbar />
      <Hero />
      <About />
      <Highlights />
      <Featured />
      <FullMenu />
      <Specialties />
      <Gallery />
      <Events />
      <Reviews />
      <ContactInfo />
      <BookingForm />
      <Footer />
      <FloatingActions />
    </div>
  );
}
