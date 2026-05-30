import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserPlus, Sparkles, BookOpen, Clock, Heart, ShieldAlert } from 'lucide-react';
import { Member } from '../types';

interface AdmissionSectionProps {
  onRegisterSuccess: (member: Member) => void;
}

export default function AdmissionSection({ onRegisterSuccess }: AdmissionSectionProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [healthInfo, setHealthInfo] = useState('');
  const [membershipType, setMembershipType] = useState<'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Annual'>('Monthly');
  
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setIsSubmitting(true);

    // Rigorous Validation
    if (!name.trim()) return err('Name is required.');
    if (!age || isNaN(Number(age)) || Number(age) < 12 || Number(age) > 90) return err('Please provide a valid age between 12 and 90.');
    if (!mobile.trim()) return err('Mobile Number is required.');
    
    // Quick Indian/General Phone Validation
    const rawMob = mobile.replace(/\D/g, '');
    if (rawMob.length < 10) return err('Please enter a valid 10-digit mobile number.');

    if (!email.trim() || !email.includes('@')) return err('Please enter a valid email address.');
    if (!healthInfo.trim()) return err('Please list any health conditions or describe "None" for physical safety reviews.');

    // Assemble new Member Profile
    const newMember: Member = {
      id: `mem-${Date.now()}`,
      name: name.trim(),
      age: Number(age),
      gender,
      mobile: rawMob,
      email: email.trim().toLowerCase(),
      healthInfo: healthInfo.trim(),
      membershipType,
      status: 'Active',
      joinedDate: new Date().toISOString().split('T')[0],
      attendanceCount: 0,
      progressHistory: [
        {
          date: new Date().toISOString().split('T')[0],
          weight: 70, // Baseline defaults
          bodyFat: 18,
          strengthScore: 40,
          mmaScore: 30,
        }
      ],
    };

    setTimeout(() => {
      onRegisterSuccess(newMember);
      setIsSubmitting(false);
      // Reset form fields
      setName('');
      setAge('');
      setMobile('');
      setEmail('');
      setHealthInfo('');
    }, 1000);
  };

  const err = (msg: string) => {
    setFormError(msg);
    setIsSubmitting(false);
    window.scrollTo({ top: 300, behavior: 'smooth' });
    return;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      
      {/* Intro section */}
      <div className="flex flex-col space-y-3 text-left">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-500">Admission Portal</span>
        <h2 className="font-sans text-3xl font-extrabold text-white sm:text-4xl">
          Online Gym Registration
        </h2>
        <div className="h-1 w-20 bg-red-650 rounded" />
        <p className="font-sans text-sm text-zinc-400 max-w-2xl leading-relaxed">
          Submit your official physical metadata to register your member card, choose your billing tier, and initialize progress charts immediately.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
        
        {/* Left Column - Instructions and Perks */}
        <div className="lg:col-span-4 space-y-8">
          <div className="rounded-2xl border border-zinc-900 bg-zinc-950 p-6 space-y-6">
            <h3 className="font-sans text-lg font-bold text-white flex items-center space-x-2">
              <Sparkles className="h-4 w-4 text-red-500" />
              <span>Membership Perks</span>
            </h3>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <BookOpen className="h-4.5 w-4.5 text-zinc-505 shrink-0 mt-0.5 mt-0.5 text-red-500" />
                <div>
                  <h4 className="font-sans text-xs font-bold text-zinc-200">Personalized Workout Log</h4>
                  <p className="font-sans text-[11px] text-zinc-400 leading-relaxed mt-0.5">Activate customizable schedules mapped directly on your live physical dashboard.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="h-4.5 w-4.5 text-zinc-505 shrink-0 mt-0.5 text-red-500" />
                <div>
                  <h4 className="font-sans text-xs font-bold text-zinc-200">Seamless Attendance Track</h4>
                  <p className="font-sans text-[11px] text-zinc-400 leading-relaxed mt-0.5">Check-in at the gym terminal using your phone number to automatically secure streak multipliers.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Heart className="h-4.5 w-4.5 text-zinc-505 shrink-0 mt-0.5 text-red-500" />
                <div>
                  <h4 className="font-sans text-xs font-bold text-zinc-200">Certified Strength Reports</h4>
                  <p className="font-sans text-[11px] text-zinc-400 leading-relaxed mt-0.5">Access biometric charts that visualize body-fat ratios, muscle load, and skills checkpoints.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-red-950/40 bg-zinc-90 w-full p-5 flex items-start space-x-3 bg-red-950/5">
            <ShieldAlert className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-sans text-xs font-bold text-red-400 uppercase tracking-wide">Safety Statement</h4>
              <p className="font-sans text-[11px] text-zinc-400 leading-relaxed mt-1">
                All cardiovascular and physical restrictions must be documented. Under COACH guidelines, members with prior clinical surgeries undergo compulsory range-of-motion reviews before utilizing heavy free weights.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Formal Registration Form */}
        <div className="lg:col-span-8 rounded-2xl border border-zinc-850 bg-gradient-to-br from-zinc-900/30 to-zinc-950 p-6 sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="flex items-center space-x-3 pb-5 border-b border-zinc-855 border-zinc-900">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-650 text-white">
                <UserPlus className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-sans text-lg font-bold text-white">Physical Registry Form</h3>
                <p className="font-sans text-xs text-zinc-500">Provide authentic student/individual details</p>
              </div>
            </div>

            {formError && (
              <p className="rounded-xl border border-red-900/40 bg-red-950/20 p-3.5 text-xs text-red-400 font-sans" id="admission-form-error">
                {formError}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div className="space-y-2">
                <label className="font-sans text-xs font-semibold text-zinc-405 text-zinc-300">Name</label>
                <input
                  type="text"
                  id="reg-input-name"
                  placeholder="e.g. Gokul Das"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-zinc-850 bg-zinc-900 px-4 py-3 font-sans text-sm text-white placeholder-zinc-600 focus:border-red-500 focus:outline-none"
                />
              </div>

              {/* Mobile Number */}
              <div className="space-y-2">
                <label className="font-sans text-xs font-semibold text-zinc-305 text-zinc-300">Mobile Number</label>
                <input
                  type="tel"
                  id="reg-input-mobile"
                  placeholder="e.g. 6238167371"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full rounded-xl border border-zinc-850 bg-zinc-900 px-4 py-3 font-sans text-sm text-white placeholder-zinc-600 focus:border-red-500 focus:outline-none"
                />
              </div>

              {/* Age */}
              <div className="space-y-2">
                <label className="font-sans text-xs font-semibold text-zinc-305 text-zinc-300">Age</label>
                <input
                  type="number"
                  id="reg-input-age"
                  placeholder="e.g. 26"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full rounded-xl border border-zinc-850 bg-zinc-900 px-4 py-3 font-sans text-sm text-white placeholder-zinc-600 focus:border-red-500 focus:outline-none"
                />
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <label className="font-sans text-xs font-semibold text-zinc-305 text-zinc-300">Gender</label>
                <select
                  id="reg-input-gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full rounded-xl border border-zinc-850 bg-zinc-900 px-4 py-3 font-sans text-sm text-white focus:border-red-500 focus:outline-none"
                >
                  <option value="Male" className="bg-zinc-900 text-white">Male</option>
                  <option value="Female" className="bg-zinc-900 text-white">Female</option>
                  <option value="Other" className="bg-zinc-900 text-white">Other</option>
                </select>
              </div>

              {/* Email Address */}
              <div className="space-y-2 md:col-span-2">
                <label className="font-sans text-xs font-semibold text-zinc-305 text-zinc-300">Email</label>
                <input
                  type="email"
                  id="reg-input-email"
                  placeholder="e.g. fitmma.fitness@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-zinc-850 bg-zinc-900 px-4 py-3 font-sans text-sm text-white placeholder-zinc-600 focus:border-red-500 focus:outline-none"
                />
              </div>

              {/* Membership Type */}
              <div className="space-y-2 md:col-span-2">
                <label className="font-sans text-xs font-semibold text-zinc-305 text-zinc-300">Membership Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(['Monthly', 'Quarterly', 'Half-Yearly', 'Annual'] as const).map((tier) => (
                    <button
                      type="button"
                      key={tier}
                      id={`reg-membership-tab-${tier}`}
                      onClick={() => setMembershipType(tier)}
                      className={`rounded-xl border py-3 text-center font-sans text-xs font-bold uppercase transition-all ${
                        membershipType === tier
                          ? 'border-red-500 bg-red-950/20 text-red-400'
                          : 'border-zinc-850 bg-zinc-900/40 text-zinc-450 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              {/* Health Information */}
              <div className="space-y-2 md:col-span-2">
                <div className="flex justify-between items-center">
                  <label className="font-sans text-xs font-semibold text-zinc-305 text-zinc-300">Health Information</label>
                  <span className="font-sans text-[10px] text-zinc-500">(Allergies, heart conditions, injuries)</span>
                </div>
                <textarea
                  id="reg-input-health"
                  rows={3}
                  placeholder="Describe your health status, injuries, or 'None' for full clearances..."
                  value={healthInfo}
                  onChange={(e) => setHealthInfo(e.target.value)}
                  className="w-full rounded-xl border border-zinc-850 bg-zinc-900 px-4 py-3 font-sans text-sm text-white placeholder-zinc-600 focus:border-red-500 focus:outline-none"
                />
              </div>

            </div>

            <button
              type="submit"
              id="reg-btn-submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-red-600 py-4 font-sans text-sm font-semibold uppercase tracking-wider text-white shadow-xl hover:bg-red-700 active:scale-95 disabled:bg-zinc-800 disabled:text-zinc-550 transition-all flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Configuring Card Profile...</span>
                </>
              ) : (
                <span>Register & Open Profile</span>
              )}
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
