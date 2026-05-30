import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Trophy, BookOpen, Clock, Gift, Check, ShieldAlert } from 'lucide-react';
import { GymEvent } from '../types';

interface EventsSectionProps {
  events: GymEvent[];
  onRSVP: (eventId: string, mobile: string) => { success: boolean; message: string };
  registeredMobiles: { name: string; mobile: string }[];
}

export default function EventsSection({ events, onRSVP, registeredMobiles }: EventsSectionProps) {
  const [mobileInput, setMobileInput] = useState('');
  const [activeEventId, setActiveEventId] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleRSVPSubmit = (eventId: string, mobileNum: string) => {
    setOutcome(null);
    const formatted = mobileNum.replace(/\D/g, '').trim();
    if (!formatted) {
      setOutcome({ type: 'error', message: 'Please select or input your mobile number.' });
      return;
    }

    // Attempt RSVP in parent
    const res = onRSVP(eventId, formatted);
    if (res.success) {
      setOutcome({ type: 'success', message: res.message });
      setMobileInput('');
      setTimeout(() => {
        setActiveEventId(null);
        setOutcome(null);
      }, 3000);
    } else {
      setOutcome({ type: 'error', message: res.message });
    }
  };

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Competition': return <Trophy className="h-4 w-4 text-amber-500" />;
      case 'Workshop': return <BookOpen className="h-4 w-4 text-sky-500" />;
      case 'Challenge': return <Gift className="h-4 w-4 text-purple-500" />;
      default: return <Users className="h-4 w-4 text-emerald-500" />;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      
      {/* Intro */}
      <div className="flex flex-col space-y-3 text-left">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-500">Community Grid</span>
        <h2 className="font-sans text-3xl font-extrabold text-white sm:text-4xl">
          Gym Events & Challenges
        </h2>
        <div className="h-1 w-20 bg-red-650 rounded" />
        <p className="font-sans text-sm text-zinc-400 max-w-2xl leading-relaxed">
          Test your physical endurance in our seasonal fitness competitions, learn technical martial arts secrets, or join community sparring battles.
        </p>
      </div>

      {/* Events loop grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
        {events.map((evt) => {
          const isRSVPOpen = activeEventId === evt.id;
          return (
            <div
              key={evt.id}
              id={`evt-card-${evt.id}`}
              className="rounded-2xl border border-zinc-850 bg-gradient-to-br from-zinc-900/40 to-zinc-950 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="space-y-4">
                
                {/* Header info */}
                <div className="flex items-center justify-between">
                  <span className="flex items-center space-x-2 rounded-full bg-zinc-90 w-fit shrink-0 bg-zinc-900 px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-widest text-zinc-300">
                    {getCategoryIcon(evt.category)}
                    <span className="ml-1">{evt.category}</span>
                  </span>
                  
                  {evt.pointsReward && (
                    <span className="font-mono text-[11px] font-bold text-red-500 flex items-center space-x-1">
                      <span>+{evt.pointsReward} pts reward</span>
                    </span>
                  )}
                </div>

                <h3 className="font-sans text-lg font-bold text-white leading-snug">{evt.title}</h3>
                <p className="font-sans text-xs text-zinc-400 leading-relaxed">{evt.description}</p>

                {/* Date / Time bullets */}
                <div className="grid grid-cols-2 gap-4 border-t border-b border-zinc-900 py-3.5 my-4">
                  <div className="flex items-center space-x-2 font-sans text-xs text-zinc-400">
                    <Calendar className="h-4 w-4 text-zinc-500 shrink-0" />
                    <span>{evt.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 font-sans text-xs text-zinc-400">
                    <Clock className="h-4 w-4 text-zinc-500 shrink-0" />
                    <span>{evt.time}</span>
                  </div>
                </div>

                {/* RSVPs counter */}
                <div className="flex justify-between items-center text-xs">
                  <span className="font-sans text-zinc-500">Spots Remaining:</span>
                  <span className={`font-mono font-bold ${evt.spotsLeft <= 5 ? 'text-red-500 animate-pulse' : 'text-zinc-300'}`}>
                    {evt.spotsLeft} / {evt.spotsLeft + evt.registeredMobiles.length} spots
                  </span>
                </div>
              </div>

              {/* Action and RSVP Panel */}
              <div className="mt-6 pt-5 border-t border-zinc-900">
                <AnimatePresence mode="wait">
                  {!isRSVPOpen ? (
                    <button
                      id={`event-rsvp-trigger-${evt.id}`}
                      onClick={() => {
                        setActiveEventId(evt.id);
                        setOutcome(null);
                        setMobileInput(registeredMobiles[0]?.mobile || '');
                      }}
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900/50 py-2.5 font-sans text-xs font-bold uppercase tracking-widest text-zinc-300 hover:bg-zinc-805 hover:text-white transition-all"
                    >
                      Reserve Spot (RSVP)
                    </button>
                  ) : (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-4"
                      id={`event-rsvp-form-container-${evt.id}`}
                    >
                      {outcome && (
                        <p className={`rounded-xl border p-2.5 text-[11px] font-sans ${
                          outcome.type === 'success' 
                            ? 'border-green-950 bg-green-950/20 text-green-400' 
                            : 'border-red-950 bg-red-950/20 text-red-400'
                        }`} id="rsvp-outcome">
                          {outcome.message}
                        </p>
                      )}

                      {registeredMobiles.length === 0 ? (
                        <div className="space-y-2">
                          <p className="font-sans text-[11px] text-zinc-500">Type your mobile number to lock RSVP:</p>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Mobile e.g. 6238167371"
                              value={mobileInput}
                              onChange={(e) => setMobileInput(e.target.value)}
                              className="flex-1 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 font-mono text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-red-500"
                            />
                            <button
                              type="button"
                              id={`event-btn-go-rsvp-${evt.id}`}
                              onClick={() => handleRSVPSubmit(evt.id, mobileInput)}
                              className="rounded-xl bg-red-650 px-4 font-sans text-xs font-bold text-white"
                            >
                              Go
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <p className="font-sans text-[11px] text-zinc-400">Select Member to RSVP:</p>
                          <div className="flex gap-2">
                            <select
                              value={mobileInput}
                              onChange={(e) => setMobileInput(e.target.value)}
                              className="flex-1 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 font-sans text-xs text-white focus:outline-none"
                            >
                              <option value="" className="bg-zinc-900 text-white">-- Choose Profile --</option>
                              {registeredMobiles.map((m) => (
                                <option key={m.mobile} value={m.mobile} className="bg-zinc-900 text-white">
                                  {m.name} ({m.mobile})
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              id={`event-btn-go-rsvp-${evt.id}`}
                              onClick={() => handleRSVPSubmit(evt.id, mobileInput)}
                              className="rounded-xl bg-red-660 bg-red-600 px-4 font-sans text-xs font-bold text-white shrink-0"
                            >
                              Confirm
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="flex justify-end">
                        <button
                          type="button"
                          id={`event-btn-cancel-rsvp-${evt.id}`}
                          onClick={() => setActiveEventId(null)}
                          className="font-sans text-[10px] uppercase font-bold text-zinc-500 hover:text-white"
                        >
                          Cancel
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
