import { Mail, Phone } from 'lucide-react';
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
      <footer className="py-12 px-6 bg-[#FDF9F1] text-center border-t border-softgold/20">
        <p className="font-serif italic text-xl text-deeprose mb-2">
          Forever &amp; Always
        </p>
        <p className="font-sans text-xs tracking-widest text-gray-500 uppercase">
          Made with love
        </p>

        <div className="mt-8 pt-6 border-t border-softgold/20 max-w-md mx-auto">
          <p className="font-sans text-[11px] tracking-[0.18em] text-gray-500 uppercase mb-2">
            Want a similar invitation? Reach out to
          </p>
          <p className="font-serif text-lg text-deeprose mb-3">
            {weddingData.company.name}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
            <a
              href={weddingData.company.phoneHref}
              className="inline-flex items-center gap-2 font-sans text-xs tracking-wider text-gray-700 hover:text-deeprose transition-colors"
            >
              <Phone size={14} strokeWidth={1.75} />
              <span>{weddingData.company.phoneDisplay}</span>
            </a>
            <a
              href={weddingData.company.emailHref}
              className="inline-flex items-center gap-2 font-sans text-xs tracking-wider text-gray-700 hover:text-deeprose transition-colors"
            >
              <Mail size={14} strokeWidth={1.75} />
              <span>{weddingData.company.email}</span>
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
