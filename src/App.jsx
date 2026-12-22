import { Phone } from 'lucide-react';
import EnvelopeHero from './components/EnvelopeHero.jsx';
import Gallery from './components/Gallery.jsx';
import Events from './components/Events.jsx';
import RsvpSection from './components/RsvpSection.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';
import { weddingData } from './data/weddingData.js';

export default function App() {
  return (
    <main className="min-h-screen bg-champagne text-[#333] font-sans selection:bg-deeprose selection:text-white">
      <EnvelopeHero />
      <Gallery />
      <Events />
      <RsvpSection />
      <MusicPlayer />
      <footer className="py-12 bg-[#FDF9F1] text-center border-t border-softgold/20">
        <div className="mb-6">
          <p className="font-sans text-xs tracking-[0.2em] text-softgold uppercase mb-2">
            Contact Us
          </p>
          <a
            href={weddingData.contact.phoneHref}
            className="inline-flex items-center gap-2 font-sans text-sm tracking-wider text-deeprose hover:text-softgold transition-colors"
          >
            <Phone size={15} strokeWidth={1.75} />
            <span>{weddingData.contact.phoneDisplay}</span>
          </a>
        </div>
        <p className="font-serif italic text-xl text-deeprose mb-2">
          Forever &amp; Always
        </p>
        <p className="font-sans text-xs tracking-widest text-gray-500 uppercase">
          Made with love
        </p>
      </footer>
    </main>
  );
}
