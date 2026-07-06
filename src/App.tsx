import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { Testimonials } from './components/Testimonials';
import { FAQs } from './components/FAQs';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { DesignerPortfolio } from './components/DesignerPortfolio';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [prepopulatedDetails, setPrepopulatedDetails] = useState('');
  const [activeView, setActiveView] = useState<'agency' | 'designer'>('agency');

  const handleBookMeeting = () => {
    window.open('https://wa.me/919600123098', '_blank');
  };

  const handleBookWithPackage = (packageSummary: string) => {
    const text = encodeURIComponent(`Hi! I am interested in the course. Package/Customization: ${packageSummary}`);
    window.open(`https://wa.me/919600123098?text=${text}`, '_blank');
  };

  const handleNavigate = (sectionId: string) => {
    let targetId = sectionId;
    if (sectionId === 'about') {
      targetId = 'about-me';
    } else if (sectionId === 'work') {
      targetId = 'my-projects';
    } else if (sectionId === 'hero') {
      targetId = 'hero';
    }
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (activeView === 'designer') {
    return <DesignerPortfolio onBackToAgency={() => setActiveView('agency')} />;
  }

  return (
    <div className="relative min-h-screen flex flex-col justify-between">
      {/* Dynamic Animated background dots accent */}
      <div className="absolute inset-0 bg-[radial-gradient(#FF5A361a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none -z-40" />

      <div>
        {/* Floating header */}
        <Header 
          onBookMeeting={handleBookMeeting} 
          onNavigate={handleNavigate} 
        />

        {/* Hero Section */}
        <Hero 
          onBookMeeting={handleBookMeeting} 
          onViewWork={() => handleNavigate('work')} 
        />

        {/* Portfolio Case Studies Grid */}
        <Portfolio onBookMeeting={handleBookMeeting} />

        {/* Testimonials / User Reviews Section */}
        <Testimonials />

        {/* Accordion FAQs */}
        <FAQs />
      </div>

      {/* Polish footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Step-by-Step July 2026 Scheduling Modal */}
      <BookingModal 
        isOpen={bookingOpen} 
        onClose={() => setBookingOpen(false)} 
        prepopulatedDetails={prepopulatedDetails}
      />
    </div>
  );
}
