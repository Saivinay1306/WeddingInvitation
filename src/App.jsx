import EnvelopeHero from './components/EnvelopeHero.jsx';
import Gallery from './components/Gallery.jsx';
import Events from './components/Events.jsx';
import RsvpSection from './components/RsvpSection.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';

export default function App() {
  return (
    <main className="min-h-screen bg-champagne text-[#333] font-sans selection:bg-deeprose selection:text-white">
      <EnvelopeHero />
      <Gallery />
      <Events />
      <RsvpSection />
      <MusicPlayer />
      <footer className="py-12 bg-[#FDF9F1] text-center border-t border-softgold/20">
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
