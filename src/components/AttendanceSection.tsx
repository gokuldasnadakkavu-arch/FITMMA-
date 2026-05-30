import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, ShieldAlert, Sparkles, LogIn, Calendar as CalIcon, History } from 'lucide-react';
import { AttendanceLog } from '../types';

interface AttendanceSectionProps {
  logs: AttendanceLog[];
  onCheckIn: (mobile: string, workoutType: string) => { success: boolean; message: string; name?: string };
  registeredMobiles: { name: string; mobile: string; activePlanId?: string }[];
}

export default function AttendanceSection({ logs, onCheckIn, registeredMobiles }: AttendanceSectionProps) {
  const [mobile, setMobile] = useState('');
  const [workoutType, setWorkoutType] = useState('General Custom Training');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Suggested workouts list based on programs
  const workoutChoices = [
    'General Custom Training',
    'MMA Combat Sparring',
    'Kickboxing Drills',
    'Heavy Barbell Strength',
    'Metabolic Fat Burning Cardio',
    'Self-Defense Posture Drills',
    'Cardio Core Circuit',
  ];

  const handleCheckInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const match = mobile.replace(/\D/g, '').trim();
    if (!match) {
      setFeedback({ type: 'error', message: 'Please input your registered mobile number.' });
      return;
    }

    const res = onCheckIn(match, workoutType);
    if (res.success) {
      setFeedback({
        type: 'success',
        message: `Check-In Success! Welcome back, ${res.name}. Logged for today under "${workoutType}". Keep pushing!`,
      });
      setMobile('');
    } else {
      setFeedback({ type: 'error', message: res.message });
    }
  };

  const handleQuickMobileInput = (num: string) => {
    setMobile(num);
  };

  // Generate simple attendance calendar matrix for the month
  const today = new Date();
  const daysInMonth = 30; // Generalized representation of current calendar month 
  const datesArray = Array.from({ length: daysInMonth }, (_, id) => id + 1);

  // Helper to count check-ins for the month
  const currentMonthCheckInDates = logs
    .filter(log => log.date.startsWith('2026-05')) // Match current year/month
    .map(log => parseInt(log.date.split('-')[2])); // pull DD

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      
      {/* Tab intro */}
      <div className="flex flex-col space-y-3 text-left">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-500">Terminal Access</span>
        <h2 className="font-sans text-3xl font-extrabold text-white sm:text-4xl">
          Attendance Check-In
        </h2>
        <div className="h-1 w-20 bg-red-650 rounded" />
        <p className="font-sans text-sm text-zinc-400 max-w-2xl leading-relaxed">
          Check-in daily by typing your registered phone number on our terminal keypad below. This will log your metrics on your member chart.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
        
        {/* Left Column: Easy Check-In Pad */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-zinc-850 bg-gradient-to-b from-zinc-900/30 to-zinc-950 p-6 sm:p-8 space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-32 w-32 bg-red-650/5 rounded-full blur-2xl" />

            <div className="flex items-center space-x-3 pb-4 border-b border-zinc-900">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-650 text-white">
                <LogIn className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-sans text-base font-bold text-white">Gym Terminal Check-In</h3>
                <p className="font-sans text-xs text-zinc-500">Punch in your 10-digit credentials</p>
              </div>
            </div>

            {/* Terminal Feedback indicator */}
            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`rounded-xl border p-4 text-xs font-sans leading-relaxed ${
                    feedback.type === 'success' 
                      ? 'border-green-900/40 bg-green-950/20 text-green-400' 
                      : 'border-red-900/30 bg-red-950/20 text-red-400'
                  }`}
                  id="checkin-feedback"
                >
                  <div className="flex items-start space-x-2.5">
                    {feedback.type === 'success' ? (
                      <CheckCircle className="h-4 w-4 text-green-400 shrink-0 mt-0.5" />
                    ) : (
                      <ShieldAlert className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                    )}
                    <span className="font-medium">{feedback.message}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Demo Assist Block */}
            {registeredMobiles.length > 0 && (
              <div className="rounded-xl border border-zinc-900 bg-zinc-950/60 p-4">
                <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-red-500">QUICK DEMO ASSIST</span>
                <p className="font-sans text-[11px] text-zinc-400 leading-normal mt-1">
                  Click a shortcut mobile below to simulate checking in instantly:
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {registeredMobiles.map((m) => (
                    <button
                      key={m.mobile}
                      id={`chk-demo-btn-${m.mobile}`}
                      type="button"
                      onClick={() => handleQuickMobileInput(m.mobile)}
                      className="rounded-lg bg-zinc-900 px-3 py-1.5 font-mono text-[10px] text-zinc-300 hover:bg-zinc-805 border border-zinc-800 hover:border-zinc-700 transition-all"
                    >
                      {m.name} ({m.mobile})
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={handleCheckInSubmit} className="space-y-4">
              
              <div className="space-y-2">
                <label className="font-sans text-xs font-semibold text-zinc-400">Your Registered Mobile Number</label>
                <input
                  type="text"
                  placeholder="e.g. 6238167371"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full tracking-widest rounded-xl border border-zinc-855 border-zinc-800 bg-zinc-900/50 px-4 py-3 font-mono text-base text-white placeholder-zinc-700 focus:border-red-500 focus:outline-none focus:bg-zinc-905"
                  id="chk-term-input-mobile"
                />
              </div>

              <div className="space-y-2">
                <label className="font-sans text-xs font-semibold text-zinc-400">Select Workout Type For Today</label>
                <select
                  value={workoutType}
                  onChange={(e) => setWorkoutType(e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-3 font-sans text-xs text-white focus:border-red-500 focus:outline-none"
                  id="chk-term-input-type"
                >
                  {workoutChoices.map((w, i) => (
                    <option key={i} value={w} className="bg-zinc-900 text-white">{w}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                id="chk-term-btn-submit"
                className="w-full rounded-xl bg-red-600/90 py-3 font-sans text-xs font-bold uppercase tracking-widest text-white shadow-xl hover:bg-red-700 active:scale-95 transition-all flex items-center justify-center space-x-2"
              >
                <span>Check-In Attendance</span>
              </button>
            </form>

          </div>
        </div>

        {/* Right Column: Calendar Grid Report & Workout History List */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Monthly grid */}
          <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
              <div className="flex items-center space-x-2">
                <CalIcon className="h-4.5 w-4.5 text-red-500" />
                <h3 className="font-sans text-sm font-bold text-white">Monthly Attendance Report</h3>
              </div>
              <span className="rounded-full bg-red-950/20 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-red-400">
                May 2026 (Active)
              </span>
            </div>

            <p className="font-sans text-xs text-zinc-400 leading-normal">
              Solid black items represents complete check-in sessions. Complete 15+ sessions a month to maintain streak status.
            </p>

            {/* Simple dates grid matrix */}
            <div className="grid grid-cols-7 gap-2.5 max-w-sm">
              {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((day) => (
                <div key={day} className="font-sans text-[10px] font-bold text-zinc-600 text-center uppercase">{day}</div>
              ))}
              
              {/* Dummy padding columns because month starts on Friday (2026-05-01 is a Friday) */}
              {Array.from({ length: 4 }).map((_, id) => (
                <div key={`pad-${id}`} className="aspect-square" />
              ))}

              {datesArray.map((date) => {
                const wasHere = currentMonthCheckInDates.includes(date);
                return (
                  <div
                    key={date}
                    className={`aspect-square flex items-center justify-center rounded-lg font-mono text-xs font-bold border transition-all ${
                      wasHere
                        ? 'bg-red-600 text-white border-red-500 shadow-md shadow-red-950/25'
                        : 'bg-zinc-900/40 text-zinc-600 border-zinc-900 hover:border-zinc-800'
                    }`}
                  >
                    {date}
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-zinc-900 pt-5 text-left">
              <div>
                <p className="font-mono text-[9px] text-zinc-500 uppercase">MONTHLY SESSIONS</p>
                <p className="font-sans text-lg font-bold text-white mt-1">{currentMonthCheckInDates.length} Days logged</p>
              </div>
              <div>
                <p className="font-mono text-[9px] text-zinc-500 uppercase">GYM STREAK</p>
                <p className="font-sans text-lg font-bold text-green-500 mt-1">
                  {currentMonthCheckInDates.length >= 10 ? '★ Ultra Active' : '● Building'}
                </p>
              </div>
            </div>
          </div>

          {/* Workout History log list */}
          <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 space-y-4">
            <div className="flex items-center space-x-2 border-b border-zinc-900 pb-4">
              <History className="h-4.5 w-4.5 text-red-500" />
              <h3 className="font-sans text-sm font-bold text-white">Today's Live Workout Log</h3>
            </div>

            <div className="overflow-x-auto">
              {logs.length === 0 ? (
                <p className="font-sans text-xs italic text-zinc-600 py-4 text-center">No check-in logs submitted for today yet.</p>
              ) : (
                <table className="w-full text-left font-sans text-xs">
                  <thead>
                    <tr className="border-b border-zinc-900 text-zinc-500 font-semibold">
                      <th className="pb-2.5">Athlete</th>
                      <th className="pb-2.5">Check-In Time</th>
                      <th className="pb-2.5">Workout Category</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Reverse logs to show newest first */}
                    {[...logs].reverse().slice(0, 10).map((log) => (
                      <tr key={log.id} className="border-b border-zinc-900/50 text-zinc-300">
                        <td className="py-3 font-semibold text-white">{log.memberName}</td>
                        <td className="py-3 font-mono text-zinc-400">{log.time}</td>
                        <td className="py-3 text-red-400 font-medium">{log.workoutType}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
