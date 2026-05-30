import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Dumbbell, Award, Flame, Calendar, Clock, ArrowRight, UserCheck } from 'lucide-react';
import { WORKOUT_PLANS } from '../data';
import { WorkoutPlan } from '../types';

interface WorkoutsSectionProps {
  activeMemberMobile: string | null;
  onActivatePlan: (mobile: string, planId: string) => void;
  registeredMobiles: { name: string; mobile: string }[];
  onNavigate: (section: string) => void;
}

export default function WorkoutsSection({ 
  activeMemberMobile, 
  onActivatePlan, 
  registeredMobiles,
  onNavigate 
}: WorkoutsSectionProps) {
  const [selectedPlan, setSelectedPlan] = useState<WorkoutPlan | null>(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [phoneInput, setPhoneInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Handle plan selection to trigger activation modal/process
  const triggerActivation = (plan: WorkoutPlan) => {
    setSelectedPlan(plan);
    if (activeMemberMobile) {
      // Direct activation if logged in
      onActivatePlan(activeMemberMobile, plan.id);
      setSuccessMsg(`Successfully activated "${plan.name}" for your profile!`);
      setTimeout(() => setSuccessMsg(''), 4000);
    } else {
      setPhoneInput(registeredMobiles[0]?.mobile || '');
      setShowAssignModal(true);
    }
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    
    const formatted = phoneInput.trim();
    if (!formatted) {
      setErrorMsg('Please select or input a mobile number.');
      return;
    }

    // Check if member exists
    const match = registeredMobiles.find(m => m.mobile === formatted);
    if (!match) {
      setErrorMsg('This mobile number is not registered. Please register in the Admission section first!');
      return;
    }

    if (selectedPlan) {
      onActivatePlan(formatted, selectedPlan.id);
      setSuccessMsg(`"${selectedPlan.name}" activated successfully for ${match.name}!`);
      setShowAssignModal(false);
      setTimeout(() => setSuccessMsg(''), 4000);
    }
  };

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'Beginner': return <Clock className="h-5 w-5 text-emerald-500" />;
      case 'Intermediate': return <Dumbbell className="h-5 w-5 text-amber-500" />;
      case 'Advanced': return <Award className="h-5 w-5 text-red-500" />;
      default: return <Clock className="h-5 w-5" />;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      
      {/* Intro */}
      <div className="flex flex-col space-y-3 text-left">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-500">Plan Blueprint</span>
        <h2 className="font-sans text-3xl font-extrabold text-white sm:text-4xl">
          Personalized Workout Plans
        </h2>
        <div className="h-1 w-20 bg-red-650 rounded" />
        <p className="font-sans text-sm text-zinc-400 max-w-2xl leading-relaxed">
          Interactive day-by-day logs for structural development, muscle hypertrophy, and fight performance training. Select your level to begin logging.
        </p>
      </div>

      {/* Success notification banner */}
      {successMsg && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-green-900/50 bg-green-950/20 p-4 text-left text-sm text-green-400"
          id="workout-success-banner"
        >
          <div className="flex items-center space-x-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500/10 text-green-400 font-bold">✓</span>
            <span className="font-sans font-medium">{successMsg}</span>
          </div>
        </motion.div>
      )}

      {/* Workout tiers comparison grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {WORKOUT_PLANS.map((plan) => {
          const isActiveForUser = activeMemberMobile && registeredMobiles.find(m => m.mobile === activeMemberMobile)?.mobile; // simulated check
          return (
            <div 
              key={plan.id}
              id={`plan-card-${plan.id}`}
              className="rounded-2xl border border-zinc-850 bg-gradient-to-b from-zinc-900/30 to-zinc-950 p-6 flex flex-col justify-between text-left relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-zinc-850">
                  <span className={`rounded-full px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-widest ${
                    plan.tier === 'Beginner' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25' :
                    plan.tier === 'Intermediate' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/25' :
                    'bg-red-500/10 text-red-400 border border-red-500/25'
                  }`}>
                    {plan.tier}
                  </span>
                  {getTierIcon(plan.tier)}
                </div>

                <h3 className="font-sans text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="font-sans text-xs text-zinc-400 mb-6 leading-relaxed">{plan.description}</p>

                {/* Focus metrics bullets */}
                <div className="space-y-2 mb-6">
                  {plan.focus.map((f, id) => (
                    <div key={id} className="flex items-center space-x-2 text-zinc-300">
                      <Check className="h-4 w-4 text-red-500 shrink-0" />
                      <span className="font-sans text-xs">{f}</span>
                    </div>
                  ))}
                </div>

                {/* Quick stats indicators */}
                <div className="grid grid-cols-2 gap-4 rounded-xl bg-zinc-950 p-3 mb-6">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                    <div>
                      <p className="font-mono text-[9px] text-zinc-500 uppercase">Duration</p>
                      <p className="font-sans text-xs font-bold text-zinc-200">{plan.durationWeeks} Weeks</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-3.5 w-3.5 text-zinc-500" />
                    <div>
                      <p className="font-mono text-[9px] text-zinc-500 uppercase">Frequency</p>
                      <p className="font-sans text-xs font-bold text-zinc-200">{plan.frequency}</p>
                    </div>
                  </div>
                </div>

                {/* Day schedules drawer log */}
                <div className="space-y-4">
                  <h4 className="font-mono text-[10px] uppercase font-bold tracking-wider text-zinc-500">Day Schedules</h4>
                  <div className="space-y-3">
                    {plan.schedule.map((sch, sid) => (
                      <div key={sid} className="rounded-lg border border-zinc-900 bg-zinc-950/40 p-3">
                        <p className="font-sans text-xs font-bold text-red-400 mb-2">{sch.day}</p>
                        <div className="space-y-1">
                          {sch.exercises.slice(0, 3).map((ex, exid) => (
                            <div key={exid} className="flex justify-between text-[11px] text-zinc-400 border-b border-zinc-900/40 pb-1 last:border-0 last:pb-0">
                              <span>{ex.name}</span>
                              <span className="font-mono text-zinc-500">{ex.sets}x{ex.reps}</span>
                            </div>
                          ))}
                          {sch.exercises.length > 3 && (
                            <p className="text-[9px] font-mono italic text-zinc-650">+ {sch.exercises.length - 3} more exercises in log</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-zinc-850">
                <button
                  id={`btn-plan-activate-${plan.id}`}
                  onClick={() => triggerActivation(plan)}
                  className="w-full flex items-center justify-center space-x-2 rounded-xl bg-red-650 py-3 font-sans text-xs font-bold uppercase tracking-widest text-white hover:bg-red-700 active:scale-95 transition-all shadow-lg hover:shadow-red-950/20"
                >
                  <span>Activate This Plan</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Assign Plan Modal popup */}
      <AnimatePresence>
        {showAssignModal && selectedPlan && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAssignModal(false)}
              className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm"
              id="plan-modal-backdrop"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-zinc-850 bg-zinc-950 p-6 shadow-2xl"
              id="plan-assign-dialog"
            >
              <form onSubmit={handleModalSubmit} className="space-y-6 text-left">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600 text-white">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-base font-bold text-white">Activate {selectedPlan.tier} Plan</h3>
                    <p className="font-sans text-xs text-zinc-500">Attach blueprint for immediate status logs</p>
                  </div>
                </div>

                {errorMsg && (
                  <p className="rounded bg-red-950/20 border border-red-900/30 p-2 text-xs text-red-400 font-sans" id="plan-error">
                    {errorMsg}
                  </p>
                )}

                {registeredMobiles.length === 0 ? (
                  <div className="rounded-xl border border-zinc-900 bg-zinc-900/20 p-4 text-center space-y-3">
                    <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                      No active registry profiles available. Head to the Admission section to register a new account instantly!
                    </p>
                    <button
                      type="button"
                      id="plan-modal-goto-reg"
                      onClick={() => {
                        setShowAssignModal(false);
                        onNavigate('admission');
                      }}
                      className="rounded-full bg-red-600 px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-wider text-white"
                    >
                      Go to Admission Form
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                      <label className="font-sans text-xs font-semibold text-zinc-400">Select Registered Member Profile</label>
                      <select
                        id="plan-modal-select"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        className="w-full rounded-xl border border-zinc-850 bg-zinc-900 px-3 py-2.5 font-sans text-sm text-white focus:border-red-500 focus:outline-none"
                      >
                        <option value="" className="bg-zinc-900 text-white">-- Choose a Profile --</option>
                        {registeredMobiles.map((m) => (
                          <option key={m.mobile} value={m.mobile} className="bg-zinc-900 text-white">
                            {m.name} ({m.mobile})
                          </option>
                        ))}
                      </select>
                      <p className="font-sans text-[10px] text-zinc-500 leading-normal mt-1">
                        Selecting one of our default demo profiles above allows you to immediately pop up charts and reports on the Members Tab!
                      </p>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        id="plan-modal-cancel"
                        onClick={() => setShowAssignModal(false)}
                        className="flex-1 rounded-xl border border-zinc-800 bg-zinc-900/60 py-2.5 font-sans text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        id="plan-modal-confirm"
                        className="flex-1 rounded-xl bg-red-600 py-2.5 font-sans text-xs font-bold uppercase tracking-widest text-white hover:bg-red-700"
                      >
                        Activate Plan
                      </button>
                    </div>
                  </>
                )}
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
