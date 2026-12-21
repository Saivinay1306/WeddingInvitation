import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData.js';

export default function Gallery() {
  return (
    <section className="py-24 bg-champagne relative">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-sans text-sm tracking-[0.2em] text-softgold uppercase mb-4">
            Our Journey
          </h2>
          <h3 className="font-serif text-4xl text-deeprose">
            Moments into Memories
          </h3>
        </div>
        <div className="flex flex-col gap-16">
          {weddingData.gallery.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="relative p-4 bg-white rounded-sm shadow-xl flex flex-col items-center"
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-auto object-cover aspect-[4/5] sm:aspect-[3/2] rounded filter sepia-[0.2]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 bg-white px-8 py-3 border border-softgold/30 shadow-sm">
                <p className="font-serif italic text-lg text-deeprose">
                  {item.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
