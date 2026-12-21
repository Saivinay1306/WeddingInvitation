import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { weddingData } from '../data/weddingData.js';

export default function EnvelopeHero() {
  const [isOpen, setIsOpen] = useState(false);
  const longestNameLength = Math.max(
    weddingData.couple.groom.trim().length,
    weddingData.couple.bride.trim().length,
    1
  );
  const nameFontSize = `clamp(1.75rem, ${Math.min(18, 175 / longestNameLength).toFixed(2)}cqi, 4.5rem)`;

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-champagne">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: `url('${weddingData.heroBackdrop}')` }}
      />
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="invitation"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg min-h-[80vh] bg-[#FDF9F1] rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] flex flex-col items-center text-center mt-32 z-30 overflow-hidden"
            layoutId="invitation-container"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="flex flex-col items-center w-full px-8 pt-8 pb-6 @container"
            >
              <h2 className="text-softgold font-sans tracking-[0.2em] text-sm uppercase mb-4">
                You are invited
              </h2>
              <h1
                className="font-serif text-deeprose mb-2 w-full flex flex-col items-center leading-[1.15]"
                style={{ fontSize: nameFontSize }}
              >
                <span className="block whitespace-nowrap">
                  {weddingData.couple.bride}
                </span>
                <span className="block text-[0.65em] italic text-softgold leading-none my-2">
                  &amp;
                </span>
                <span className="block whitespace-nowrap">
                  {weddingData.couple.groom}
                </span>
              </h1>
              <div className="w-16 h-[1px] bg-softgold my-6" />
              <p className="font-sans text-gray-600 max-w-sm leading-relaxed">
                We invite you to share in our joy and celebrate our love
                securely held in the bonds of marriage.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="relative flex-1 w-full min-h-[180px] bg-cover bg-center"
              style={{ backgroundImage: "url('http://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800')" }}
            >
              <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#FDF9F1] to-transparent pointer-events-none" />
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="envelope"
            role="button"
            tabIndex={0}
            aria-label="Tap to reveal wedding invitation"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, translateY: -20 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="relative w-80 h-auto aspect-[3/4] bg-[#efe2cf] rounded-md shadow-2xl flex flex-col items-center justify-center cursor-pointer border border-[#d4c3ab]"
            onClick={() => setIsOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsOpen(true);
              }
            }}
            layoutId="invitation-container"
          >
            <div className="absolute top-0 left-0 w-full h-1/2 bg-[#e6d5bd] clip-v-shape origin-top shadow-sm z-10" />
            <motion.div
              className="absolute z-20 w-24 h-24 bg-deeprose rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.3)] flex items-center justify-center border-4 border-[#9a3838] text-champagne font-serif text-3xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {weddingData.couple.monogram}
            </motion.div>
            <p className="absolute bottom-10 z-20 font-sans tracking-widest text-deeprose text-sm animate-pulse">
              TAP TO REVEAL
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
