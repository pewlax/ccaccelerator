import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import SpecialOffer from './components/SpecialOffer';
import Founders from './components/Founders';
import Clients from './components/Clients';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-purple-600/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-40 right-1/3 w-80 h-80 bg-purple-500/4 rounded-full blur-[140px]"></div>
      </div>
      <Header />
      <Hero />
      <Services />
      <SpecialOffer />
      <Founders />
      <Clients />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
