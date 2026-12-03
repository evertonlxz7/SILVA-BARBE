import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Team from '@/components/Team';
import Booking from '@/components/Booking';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';

export default function App() {
  return (
    <div className="min-h-screen bg-night-950">
      <Header />
      <main>
        <Hero />
        <Services />
        <Team />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
