import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Phone } from 'lucide-react';
import { weddingData } from '../data/weddingData.js';

const SHEET_URL = import.meta.env.VITE_GOOGLE_SHEET_URL;

export default function RsvpSection() {
  const [rsvpData, setRsvpData] = useState({
    name: '',
    phone: '',
    willJoin: 'yes',
    partySize: '1',
    events: [],
  });
  const [pollGuess, setPollGuess] = useState('');
  const [guestNote, setGuestNote] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!SHEET_URL) {
      setError('RSVP form is not connected to Google Sheets yet.');
      return;
    }

    const isJoining = rsvpData.willJoin === 'yes';
    const selectedEventTitles = isJoining
      ? weddingData.events
          .filter((ev) => rsvpData.events.includes(ev.id))
          .map((ev) => ev.title)
          .join(', ')
      : '';

    const payload = {
      name: rsvpData.name.trim(),
      phone: rsvpData.phone.trim(),
      willJoin: isJoining ? 'Joyfully Accept' : 'Regretfully Decline',
      partySize: isJoining ? rsvpData.partySize : '0',
      events: selectedEventTitles,
      pollGuess,
      guestNote: guestNote.trim(),
    };

    setSubmitting(true);
    try {
      const response = await fetch(SHEET_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to save RSVP.');
      }

      const result = await response.json();
      if (result.status !== 'ok') {
        throw new Error(result.message || 'Failed to save RSVP.');
      }

      setSubmitted(true);
    } catch (err) {
      console.error('RSVP submission error:', err);
      setError(
        'Could not send your RSVP right now. Please try again or contact us directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const selectedLabels =
    rsvpData.events.length === 0
      ? 'Select Events'
      : weddingData.events
          .filter((ev) => rsvpData.events.includes(ev.id))
          .map((ev) => ev.title)
          .join(', ');

  return (
    <section className="py-24 bg-champagne relative">
      <div className="max-w-xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-sans text-sm tracking-[0.2em] text-softgold uppercase mb-4">
            Be our Guest
          </h2>
          <h3 className="font-serif text-4xl text-deeprose">
            RSVP &amp; Wishes
          </h3>
        </div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-12 text-center rounded-sm shadow-xl border border-softgold/20"
          >
            <h4 className="font-serif text-3xl text-deeprose mb-4">
              Thank You!
            </h4>
            <p className="font-sans text-gray-600">
              Your RSVP and warm wishes have been received. We can&apos;t wait
              to see you soon.
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-white p-8 sm:p-12 shadow-xl border border-softgold/20 flex flex-col gap-8"
          >
            <div className="space-y-4">
              <h4 className="font-serif text-2xl text-deeprose border-b border-champagne pb-2">
                Your Details
              </h4>

              <div>
                <label className="block text-xs font-sans tracking-widest text-gray-500 uppercase mb-2">
                  Name
                </label>
                <input
                  required
                  type="text"
                  className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-deeprose bg-transparent transition-colors"
                  value={rsvpData.name}
                  onChange={(e) =>
                    setRsvpData({ ...rsvpData, name: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-xs font-sans tracking-widest text-gray-500 uppercase mb-2">
                  Phone Number
                </label>
                <input
                  required
                  type="tel"
                  className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-deeprose bg-transparent transition-colors"
                  value={rsvpData.phone}
                  onChange={(e) =>
                    setRsvpData({ ...rsvpData, phone: e.target.value })
                  }
                />
              </div>

              <div className="flex flex-col gap-6 pt-2">
                <div>
                  <label className="block text-xs font-sans tracking-widest text-gray-500 uppercase mb-2">
                    Will you join?
                  </label>
                  <select
                    className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-deeprose bg-transparent text-gray-700"
                    value={rsvpData.willJoin}
                    onChange={(e) => {
                      setRsvpData({ ...rsvpData, willJoin: e.target.value });
                      if (e.target.value === 'no') setDropdownOpen(false);
                    }}
                  >
                    <option value="yes">Joyfully Accept</option>
                    <option value="no">Regretfully Decline</option>
                  </select>
                </div>

                {rsvpData.willJoin === 'yes' && (
                  <div className="flex flex-col sm:flex-row gap-6 border-transparent">
                    <div className="w-full sm:w-1/3">
                      <label className="block text-xs font-sans tracking-widest text-gray-500 uppercase mb-2">
                        Party Size
                      </label>
                      <select
                        className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-deeprose bg-transparent text-gray-700"
                        value={rsvpData.partySize}
                        onChange={(e) =>
                          setRsvpData({
                            ...rsvpData,
                            partySize: e.target.value,
                          })
                        }
                      >
                        {[1, 2, 3, 4, 5].map((num) => (
                          <option key={num} value={num}>
                            {num}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="w-full sm:w-2/3 relative">
                      <label className="block text-xs font-sans tracking-widest text-gray-500 uppercase mb-2">
                        Events Attending
                      </label>
                      <button
                        type="button"
                        aria-expanded={dropdownOpen}
                        className="w-full border-b border-gray-300 py-2 cursor-pointer flex justify-between items-center text-gray-700 text-left"
                        onClick={() => setDropdownOpen((o) => !o)}
                      >
                        <span className="truncate pr-4">{selectedLabels}</span>
                        <ChevronDown
                          size={16}
                          className={`transition-transform shrink-0 ${
                            dropdownOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {dropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute top-full left-0 w-full mt-1 bg-white border border-softgold/20 shadow-xl z-20 flex flex-col py-2 max-h-48 overflow-y-auto"
                          >
                            {weddingData.events.map((ev) => {
                              const checked = rsvpData.events.includes(ev.id);
                              return (
                                <label
                                  key={ev.id}
                                  className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${
                                    checked
                                      ? 'bg-[#efe2cf]'
                                      : 'hover:bg-champagne/50'
                                  }`}
                                >
                                  <div
                                    className={`w-5 h-5 flex flex-shrink-0 items-center justify-center border rounded-sm transition-colors ${
                                      checked
                                        ? 'bg-deeprose border-deeprose'
                                        : 'border-gray-400'
                                    }`}
                                  >
                                    {checked && (
                                      <Check
                                        size={14}
                                        className="text-white"
                                        strokeWidth={3}
                                      />
                                    )}
                                  </div>
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setRsvpData((prev) => ({
                                          ...prev,
                                          events: [...prev.events, ev.id],
                                        }));
                                      } else {
                                        setRsvpData((prev) => ({
                                          ...prev,
                                          events: prev.events.filter(
                                            (id) => id !== ev.id
                                          ),
                                        }));
                                      }
                                    }}
                                    className="hidden"
                                  />
                                  <span
                                    className={`font-sans text-sm select-none truncate transition-colors ${
                                      checked
                                        ? 'text-deeprose font-medium'
                                        : 'text-gray-700'
                                    }`}
                                  >
                                    {ev.title}
                                  </span>
                                </label>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <h4 className="font-serif text-2xl text-deeprose border-b border-champagne pb-2">
                Fun Poll
              </h4>
              <label className="block text-sm font-sans text-gray-700 mb-4">
                Who will cry the most during the vows?
              </label>
              <div className="flex flex-wrap gap-3">
                {weddingData.pollOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setPollGuess(option)}
                    className={`px-6 py-2 rounded-full border text-sm transition-colors cursor-pointer ${
                      pollGuess === option
                        ? 'bg-softgold border-softgold text-white'
                        : 'border-gray-300 text-gray-600 hover:border-softgold hover:text-softgold'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <h4 className="font-serif text-2xl text-deeprose border-b border-champagne pb-2">
                Guestbook
              </h4>
              <label className="block text-xs font-sans tracking-widest text-gray-500 uppercase mb-2">
                Words for Forever
              </label>
              <textarea
                rows={3}
                placeholder="Leave a heartfelt note for the couple..."
                className="w-full border border-gray-300 p-3 focus:outline-none focus:border-deeprose bg-transparent transition-colors resize-none text-gray-700 placeholder:text-gray-400"
                value={guestNote}
                onChange={(e) => setGuestNote(e.target.value)}
              />
            </div>

            {error && (
              <p
                role="alert"
                className="text-sm font-sans text-red-700 bg-red-50 border border-red-200 px-4 py-3"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 mt-4 bg-deeprose text-white font-sans text-xs tracking-[0.2em] uppercase hover:bg-[#852c2c] transition-colors shadow-lg cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? 'Sending...' : 'Send RSVP'}
            </button>
          </motion.form>
        )}

        <div className="mt-10 pt-8 border-t border-softgold/25 text-center">
          <p className="font-sans text-xs tracking-[0.2em] text-softgold uppercase mb-2">
            For Event Queries
          </p>
          <p className="font-serif text-lg text-deeprose mb-2">
            {weddingData.eventContact.name}
          </p>
          <a
            href={weddingData.eventContact.phoneHref}
            className="inline-flex items-center gap-2 font-sans text-sm tracking-wider text-deeprose hover:text-softgold transition-colors"
          >
            <Phone size={15} strokeWidth={1.75} />
            <span>{weddingData.eventContact.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
