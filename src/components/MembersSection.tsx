import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, UserCheck, Shield, Activity, Calendar, FileText, Sparkles, TrendingUp, ChevronRight } from 'lucide-react';
import { Member } from '../types';
import { WORKOUT_PLANS } from '../data';

interface MembersSectionProps {
  members: Member[];
  activeMemberMobile: string | null;
  onSelectMember: (mobile: string) => void;
  onNavigate: (section: string) => void;
}

export default function MembersSection({ members, activeMemberMobile, onSelectMember, onNavigate }: MembersSectionProps) {
  const [searchInput, setSearchInput] = useState('');
  const [searchError, setSearchError] = useState('');

  // Active member object resolver
  const activeMember = members.find(m => m.mobile === activeMemberMobile);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError('');
    
    const clean = searchInput.replace(/\D/g, '').trim();
    if (!clean) {
      setSearchError('Input a valid mobile number.');
      return;
    }

    const match = members.find(m => m.mobile === clean);
    if (match) {
      onSelectMember(clean);
      setSearchInput('');
    } else {
      setSearchError('Mobile number not found. Access a demo profile below or register inside the Admission portal!');
    }
  };

  const getActivePlanName = (planId?: string) => {
    if (!planId) return null;
    const match = WORKOUT_PLANS.find(p => p.id === planId);
    return match ? `${match.name} (${match.tier})` : null;
  };

  // Helper code to map historical progress weights into visual points for SVG rendering
  const renderCustomSVGChart = (history: { date: string; weight: number; bodyFat: number; strengthScore: number; mmaScore: number }[]) => {
    if (!history || history.length < 2) {
      return (
        <div className="rounded-xl border border-zinc-900 bg-zinc-950 p-6 text-center text-zinc-500 font-sans text-xs">
          Not enough historical tracking dates to render a baseline trend. Log more check-ins to unlock.
        </div>
      );
    }

    const width = 500;
    const height = 150;
    const padding = 20;

    // Weight bounds calculation
    const weights = history.map(h => h.weight);
    const minW = Math.min(...weights) - 2;
    const maxW = Math.max(...weights) + 2;
    const rangeW = maxW - minW || 1;

    // Map weights to graph coordinates
    const pointsW = history.map((h, i) => {
      const x = padding + (i / (history.length - 1)) * (width - padding * 2);
      const y = height - padding - ((h.weight - minW) / rangeW) * (height - padding * 2);
      return `${x},${y}`;
    }).join(' ');

    // Strength coordinates mapping
    const strengths = history.map(h => h.strengthScore);
    const minS = Math.min(...strengths) - 5;
    const maxS = Math.max(...strengths) + 5;
    const rangeS = maxS - minS || 1;

    const pointsS = history.map((h, i) => {
      const x = padding + (i / (history.length - 1)) * (width - padding * 2);
      const y = height - padding - ((h.strengthScore - minS) / rangeS) * (height - padding * 2);
      return `${x},${y}`;
    }).join(' ');

    return (
      <div className="space-y-6">
        <div>
          <h4 className="font-sans text-xs font-bold text-zinc-400 mb-3 flex items-center space-x-1.5">
            <TrendingUp className="h-4 w-4 text-red-500" />
            <span>Biometric Progress Path</span>
          </h4>
          
          {/* Legend indicator */}
          <div className="flex gap-4 mb-4 text-[10px] font-mono">
            <div className="flex items-center space-x-1.5 text-red-400">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              <span>Weight Trend (kg)</span>
            </div>
            <div className="flex items-center space-x-1.5 text-amber-400">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              <span>Strength Load Score</span>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-900 bg-zinc-950 p-4">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible select-none">
              
              {/* Grid Lines */}
              <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#18181b" strokeWidth="1" />
              <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="#18181b" strokeWidth="1" />
              <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#27272a" strokeWidth="1" />

              {/* Guidelines helper values */}
              <text x={padding} y={padding - 4} fill="#52525b" fontSize="8" fontFamily="monospace">MAX VALUE</text>
              <text x={padding} y={height - padding + 10} fill="#52525b" fontSize="8" fontFamily="monospace">MIN BASE</text>

              {/* Weight Line */}
              <polyline
                fill="none"
                stroke="#dc2626"
                strokeWidth="2.5"
                points={pointsW}
                className="drop-shadow-[0_2px_4px_rgba(220,38,38,0.2)]"
              />

              {/* Weight points dot marker */}
              {history.map((h, i) => {
                const x = padding + (i / (history.length - 1)) * (width - padding * 2);
                const y = height - padding - ((h.weight - minW) / rangeW) * (height - padding * 2);
                return (
                  <g key={`w-${i}`}>
                    <circle cx={x} cy={y} r="4" fill="#ef4444" stroke="#000" strokeWidth="1" />
                    <text x={x} y={y - 8} fill="#ef4444" fontSize="8" fontFamily="monospace" textAnchor="middle">{h.weight}kg</text>
                  </g>
                );
              })}

              {/* Strength Line */}
              <polyline
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
                points={pointsS}
                className="opacity-80"
              />

              {/* Strength points dot marker */}
              {history.map((h, i) => {
                const x = padding + (i / (history.length - 1)) * (width - padding * 2);
                const y = height - padding - ((h.strengthScore - minS) / rangeS) * (height - padding * 2);
                return (
                  <circle key={`s-${i}`} cx={x} cy={y} r="3" fill="#f59e0b" stroke="#000" strokeWidth="1" />
                );
              })}
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-zinc-900 bg-zinc-950 p-3">
            <span className="font-mono text-[9px] text-zinc-500 block uppercase">STARTING BODY FAT</span>
            <span className="font-sans text-base font-bold text-zinc-200 mt-1 block">
              {history[0].bodyFat}%
            </span>
          </div>
          <div className="rounded-xl border border-zinc-900 bg-zinc-950 p-3">
            <span className="font-mono text-[9px] text-zinc-500 block uppercase">CURRENT BODY FAT</span>
            <span className="font-sans text-base font-bold text-red-500 mt-1 block">
              {history[history.length - 1].bodyFat}%
              <span className="font-mono text-[10px] text-green-500 ml-1.5">
                (-{(history[0].bodyFat - history[history.length - 1].bodyFat).toFixed(1)}%)
              </span>
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      
      {/* Search Bar / Profile selector intro */}
      <div className="flex flex-col space-y-3 text-left">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-500">Credential Hub</span>
        <h2 className="font-sans text-3xl font-extrabold text-white sm:text-4xl">
          Members Profile & Logs
        </h2>
        <div className="h-1 w-20 bg-red-650 rounded" />
        <p className="font-sans text-sm text-zinc-400 max-w-2xl leading-relaxed">
          Unlock your member card. Enter your registered mobile number below to access your dynamic fitness logs, active plans, and progress charts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
        
        {/* Left column Search profile and shortcut lists */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-zinc-850 bg-gradient-to-b from-zinc-900/30 to-zinc-950 p-6 space-y-6">
            
            <h3 className="font-sans text-sm font-bold text-white pb-3 border-b border-zinc-900">
              Access Assessment Portal
            </h3>

            {searchError && (
              <p className="rounded-lg border border-red-900/40 bg-red-950/25 p-3 text-xs text-red-400 font-sans" id="search-err">
                {searchError}
              </p>
            )}

            <form onSubmit={handleSearchSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="font-sans text-xs text-zinc-400 font-semibold mb-1 block">Type Registered Mobile</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. 6238167371"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="w-full tracking-wider rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 pl-10 font-mono text-xs text-white placeholder-zinc-750 focus:outline-none focus:border-red-500"
                    id="search-input-mobile"
                  />
                  <Search className="absolute left-3 top-3.5 h-4 w-4 text-zinc-650 text-zinc-500" />
                </div>
              </div>

              <button
                type="submit"
                id="search-btn-enter"
                className="w-full rounded-xl bg-red-600 hover:bg-red-700 py-3 font-sans text-xs font-bold uppercase tracking-widest text-white transition-all shadow-md"
              >
                Unlock Dashboard
              </button>
            </form>

            {/* Quick selector options for demo */}
            <div className="space-y-3 pt-4 border-t border-zinc-900">
              <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-red-500">CHOOSE DEMO PROFILE OUTLETS</span>
              
              <div className="grid grid-cols-1 gap-2">
                {members.map((m) => (
                  <button
                    key={m.mobile}
                    id={`profile-demo-btn-${m.mobile}`}
                    onClick={() => onSelectMember(m.mobile)}
                    className={`flex items-center justify-between rounded-xl p-3 border transition-all text-left ${
                      activeMemberMobile === m.mobile
                        ? 'bg-red-950/20 border-red-500/40 text-red-400 shadow-md'
                        : 'bg-zinc-950 border-zinc-900 text-zinc-400 hover:bg-zinc-900 hover:text-white'
                    }`}
                  >
                    <div>
                      <h4 className="font-sans text-xs font-bold">{m.name}</h4>
                      <p className="font-mono text-[10px] text-zinc-500 mt-0.5">{m.mobile}</p>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" />
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right column Logged in Dashboard stats details */}
        <div className="lg:col-span-8">
          {activeMember ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
              id="member-active-dashboard"
            >
              
              {/* Member banner card header */}
              <div className="rounded-2xl border border-zinc-850 bg-gradient-to-r from-red-950/20 via-zinc-950 to-zinc-950 p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 h-40 w-40 bg-red-600/5 rounded-full blur-3xl" />
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="flex items-center space-x-4">
                    <div className="h-14 w-14 rounded-full bg-red-600 flex items-center justify-center font-black text-white text-lg shrink-0">
                      {activeMember.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2.5">
                        <h3 className="font-sans text-xl font-bold text-white">{activeMember.name}</h3>
                        <span className="rounded-full bg-green-500/10 text-green-400 border border-green-500/25 px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider">
                          Active State
                        </span>
                      </div>
                      <p className="font-mono text-xs text-zinc-550 text-zinc-500 mt-1">Mobile UID: {activeMember.mobile}</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-zinc-900 bg-zinc-950 p-4 text-center shrink-0">
                    <span className="font-mono text-[9px] text-zinc-500 uppercase">MEMBERSHIP PACKAGE</span>
                    <p className="font-sans text-sm font-bold text-red-500 mt-1">{activeMember.membershipType} Tier Card</p>
                  </div>
                </div>
              </div>

              {/* Status details core bullets */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                
                <div className="rounded-xl border border-zinc-900 bg-zinc-950/40 p-5 space-y-1">
                  <div className="flex items-center space-x-2 text-zinc-500">
                    <Calendar className="h-4 w-4" />
                    <span className="font-sans text-xs font-bold text-zinc-400 uppercase tracking-wide">Joint Date</span>
                  </div>
                  <p className="font-mono text-base font-bold text-zinc-200 pt-1">{activeMember.joinedDate}</p>
                </div>

                <div className="rounded-xl border border-zinc-900 bg-zinc-950/40 p-5 space-y-1">
                  <div className="flex items-center space-x-2 text-zinc-500">
                    <Activity className="h-4 w-4" />
                    <span className="font-sans text-xs font-bold text-zinc-400 uppercase tracking-wide">Workouts logged</span>
                  </div>
                  <p className="font-sans text-base font-bold text-zinc-200 pt-1">{activeMember.attendanceCount} Sessions</p>
                </div>

                <div className="rounded-xl border border-dotted border-red-900/40 bg-zinc-950/40 p-5 space-y-1">
                  <div className="flex items-center space-x-2 text-zinc-500">
                    <Shield className="h-4 w-4" />
                    <span className="font-sans text-xs font-bold text-zinc-400 uppercase tracking-wide">Accredited Focus</span>
                  </div>
                  <p className="font-sans text-[11px] leading-relaxed font-bold text-red-500 pt-1">
                    {activeMember.gender} • {activeMember.age} Yrs old
                  </p>
                </div>

              </div>

              {/* Active workout plan card */}
              <div className="rounded-2xl border border-zinc-850 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-zinc-900/10">
                <div className="space-y-1">
                  <span className="font-mono text-[9px] font-bold text-zinc-500 uppercase tracking-wider block">CURRENT ACTIVE WORKOUT PROGRAM</span>
                  <div className="flex items-center space-x-2">
                    <Sparkles className="h-4 w-4 text-amber-500" />
                    <p className="font-sans text-base font-bold text-white">
                      {getActivePlanName(activeMember.activePlanId) || 'None Active Yet'}
                    </p>
                  </div>
                </div>
                
                <button
                  id="dash-btn-workout-direct"
                  onClick={() => onNavigate('workouts')}
                  className="rounded-xl bg-red-655 bg-red-600 px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-white hover:bg-red-700 shrink-0 self-start sm:self-center transition-colors"
                >
                  {activeMember.activePlanId ? 'Re-assign Program' : 'Activate Program'}
                </button>
              </div>

              {/* Progress dynamic line charts */}
              {renderCustomSVGChart(activeMember.progressHistory)}

              {/* Health and bio reports panel */}
              <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 space-y-4">
                <div className="flex items-center space-x-2 border-b border-zinc-900 pb-3">
                  <FileText className="h-4.5 w-4.5 text-zinc-500" />
                  <h4 className="font-sans text-sm font-bold text-white">Weekly Fitness Assessment Report</h4>
                </div>
                
                <div className="space-y-4">
                  <div className="text-sm">
                    <span className="font-mono text-[10px] text-zinc-500 uppercase block font-semibold">COACH HEALTH ASSESSMENT SUMMARY</span>
                    <p className="font-sans text-zinc-350 text-zinc-300 leading-relaxed mt-1.5 bg-zinc-950 p-3.5 border border-zinc-900 rounded-xl">
                      "{activeMember.healthInfo}"
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-zinc-900/30 p-4 border border-zinc-900">
                      <span className="font-mono text-[10px] text-zinc-500 block font-semibold mb-1">STRENGTH CAPACITY LOAD</span>
                      <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden mt-2">
                        <div 
                          className="bg-amber-500 h-full rounded-full" 
                          style={{ width: `${activeMember.progressHistory[activeMember.progressHistory.length - 1].strengthScore}%` }} 
                        />
                      </div>
                      <span className="font-mono text-[10px] text-amber-500 block mt-1.5 font-bold">
                        Grade Score: {activeMember.progressHistory[activeMember.progressHistory.length - 1].strengthScore}/100
                      </span>
                    </div>

                    <div className="rounded-xl bg-zinc-900/30 p-4 border border-zinc-900">
                      <span className="font-mono text-[10px] text-zinc-500 block font-semibold mb-1">MARTIAL COMBAT SKILL RATING</span>
                      <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden mt-2">
                        <div 
                          className="bg-red-500 h-full rounded-full" 
                          style={{ width: `${activeMember.progressHistory[activeMember.progressHistory.length - 1].mmaScore}%` }} 
                        />
                      </div>
                      <span className="font-mono text-[10px] text-red-500 block mt-1.5 font-bold">
                        Grade Score: {activeMember.progressHistory[activeMember.progressHistory.length - 1].mmaScore}/100
                      </span>
                    </div>
                  </div>
                </div>

              </div>

            </motion.div>
          ) : (
            <div className="rounded-3xl border border-zinc-900 bg-zinc-950/40 p-12 text-center space-y-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-650/10 text-red-500 mx-auto border border-red-500/20">
                <UserCheck className="h-7 w-7" />
              </div>
              <div className="max-w-md mx-auto space-y-2">
                <h3 className="font-sans text-lg font-bold text-white">No Profile Unlocked</h3>
                <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                  Enter your registered mobile credentials on the credentials panel or click any of our shortcut demo profiles to immediately review fully populated trend charts, body ratios, and progress logs.
                </p>
                <div className="pt-2">
                  <button
                    id="dash-btn-goto-reg-empty"
                    onClick={() => onNavigate('admission')}
                    className="rounded-full bg-red-600 px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-white"
                  >
                    Register New Account Now
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
