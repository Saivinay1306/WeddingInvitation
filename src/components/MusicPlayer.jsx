import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Music2 } from 'lucide-react';
import { weddingData } from '../data/weddingData.js';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }
    setIsPlaying((prev) => !prev);
  };

  useEffect(() => {
    const startOnFirstClick = () => {
      if (audioRef.current && !isPlaying) {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
      document.removeEventListener('click', startOnFirstClick);
    };

    document.addEventListener('click', startOnFirstClick);
    return () => document.removeEventListener('click', startOnFirstClick);
  }, []);

  return (
    <>
      <audio ref={audioRef} loop src={weddingData.musicUrl} />
      <motion.button
        type="button"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5 }}
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-white rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.1)] flex items-center justify-center text-deeprose hover:bg-champagne transition-colors border border-softgold/30 cursor-pointer"
        aria-label="Toggle music"
      >
        {isPlaying ? (
          <Music2 size={20} className="animate-pulse" />
        ) : (
          <Music size={20} className="opacity-50" />
        )}
      </motion.button>
    </>
  );
}
