import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { weddingData } from '../data/weddingData.js';

export default function Events() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-sans text-sm tracking-[0.2em] text-softgold uppercase mb-4">
            Celebrations
          </h2>
          <h3 className="font-serif text-4xl text-deeprose">
            Sacred Ceremonies
          </h3>
        </div>
        <div className="flex flex-col gap-24">
          {weddingData.events.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col md:flex-row gap-8 items-center ${
                idx % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="w-full md:w-1/2">
                <div className="relative aspect-[3/4] w-full overflow-hidden shadow-2xl rounded-t-full p-2 border-2 border-champagne">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover rounded-t-full filter sepia-[0.1]"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2 flex flex-col items-center text-center px-4">
                <h4 className="font-serif text-3xl text-deeprose mb-2">
                  {event.title}
                </h4>
                <p className="font-sans text-softgold tracking-widest text-sm uppercase mb-6">
                  {event.date}
                </p>
                <div className="w-12 h-[1px] bg-champagne mb-6" />
                <p className="font-sans text-gray-700 mb-2">{event.time}</p>
                <p className="font-sans text-gray-500 text-sm mb-8 leading-relaxed max-w-xs">
                  {event.venue}
                </p>
                <a
                  href={event.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-deeprose text-white font-sans text-xs tracking-[0.15em] uppercase hover:bg-[#852c2c] transition-colors rounded-sm"
                >
                  <MapPin size={16} />
                  View on Maps
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
