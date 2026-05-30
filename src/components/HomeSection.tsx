import { motion } from 'motion/react';
import { Shield, Sparkles, Activity, Award, Flame, Users, Apple, Heart, ChevronRight } from 'lucide-react';
import { HERO_IMAGE } from '../data';

interface HomeSectionProps {
  onNavigate: (section: string) => void;
}

export default function HomeSection({ onNavigate }: HomeSectionProps) {
  const highlights = [
    {
      title: 'Health & Fitness Assessment',
      desc: 'Formulate accurate personal baseline biomarkers, core alignment checks, and body fat ratios.',
      icon: Activity,
      color: 'text-red-500 bg-red-500/10 hover:border-red-500/30',
      action: () => onNavigate('admission'),
    },
    {
      title: 'Personalized Workout Plans',
      desc: 'Expert-calibrated weekly programs customized for your precise kinetic goals and level.',
      icon: Sparkles,
      color: 'text-amber-500 bg-amber-500/10 hover:border-amber-500/30',
      action: () => onNavigate('workouts'),
    },
    {
      title: 'Strength Training',
      desc: 'Grow bone density, maximize raw muscular power, and enhance structural physics safely.',
      icon: Award,
      color: 'text-emerald-500 bg-emerald-500/10 hover:border-emerald-500/30',
      action: () => onNavigate('programs'),
    },
    {
      title: 'Weight Loss Programs',
      desc: 'High-metabolic conditioning circuits merged with sustainable fat oxidation routines.',
      icon: Flame,
      color: 'text-purple-500 bg-purple-500/10 hover:border-purple-500/30',
      action: () => onNavigate('programs'),
    },
    {
      title: 'Martial Arts Classes',
      desc: 'Authentic Mixed Martial Arts, combat kickboxing, tactical posture, and self-defense drills.',
      icon: Shield,
      color: 'text-sky-500 bg-sky-500/10 hover:border-sky-500/30',
      action: () => onNavigate('programs'),
    },
    {
      title: 'Group Training Sessions',
      desc: 'Empowering community-driven workouts built upon motivation, safety, and mutual success.',
      icon: Users,
      color: 'text-pink-500 bg-pink-500/10 hover:border-pink-500/30',
      action: () => onNavigate('events'),
    },
    {
      title: 'Nutrition Guidance',
      desc: 'Personalized macronutrient guidelines calibrated for your recovery and performance.',
      icon: Apple,
      color: 'text-green-500 bg-green-500/10 hover:border-green-500/30',
      action: () => onNavigate('contact'),
    },
    {
      title: 'Progress Tracking',
      desc: 'Log check-ins, record weights, visualize improvements, and access real assessment reports.',
      icon: Heart,
      color: 'text-indigo-500 bg-indigo-500/10 hover:border-indigo-500/30',
      action: () => onNavigate('members'),
    },
  ];

  return (
    <div className="flex flex-col space-y-20 pb-16">
      
      {/* 2.1 Hero Section Banner */}
      <section className="relative overflow-hidden bg-zinc-950 pt-10" id="hero-sec">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col space-y-6 text-left relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex w-fit items-center space-x-2 rounded-full border border-red-500/30 bg-red-500/5 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-red-500"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                <span>Next-Gen Fitness & Martial Arts</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-sans text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl"
              >
                Transform Your Body, <br />
                <span className="bg-gradient-to-r from-red-500 via-rose-500 to-orange-500 bg-clip-text text-transparent">
                  Strengthen Your Mind
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-sans text-base leading-relaxed text-zinc-400 sm:text-lg"
              >
                Professional Fitness Training, Martial Arts Classes, Personalized Workout Programs, 
                and Health Assessments for a Stronger & Healthier Life. Under the expert coaching 
                of accredited biomechanical athletes.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap items-center gap-4 pt-4"
              >
                <button
                  id="hero-bttn-join"
                  onClick={() => onNavigate('admission')}
                  className="rounded-full bg-red-600 px-8 py-4 font-sans text-sm font-semibold uppercase tracking-wider text-white shadow-xl shadow-red-950/20 hover:bg-red-700 active:scale-95 transition-all"
                >
                  Join Now
                </button>
                <button
                  id="hero-bttn-assess"
                  onClick={() => onNavigate('admission')}
                  className="rounded-full border border-zinc-700 bg-zinc-900/60 px-8 py-4 font-sans text-sm font-semibold uppercase tracking-wider text-zinc-200 hover:border-zinc-500 hover:bg-zinc-800 hover:text-white transition-all"
                >
                  Book Free Assessment
                </button>
              </motion.div>

              {/* Instant Social indicators */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-zinc-900 max-w-md">
                <div>
                  <h5 className="font-sans text-2xl font-bold text-white">400+</h5>
                  <p className="font-sans text-xs text-zinc-500 font-medium">Active Members</p>
                </div>
                <div>
                  <h5 className="font-sans text-2xl font-bold text-white">10+</h5>
                  <p className="font-sans text-xs text-zinc-500 font-medium">Elite Coaches</p>
                </div>
                <div>
                  <h5 className="font-sans text-2xl font-bold text-white">99%</h5>
                  <p className="font-sans text-xs text-zinc-500 font-medium">Goal Success</p>
                </div>
              </div>
            </div>

            {/* Right Interactive Visual Frame */}
            <div className="lg:col-span-5 relative w-full h-[400px] sm:h-[480px] lg:h-[550px] rounded-3xl overflow-hidden shadow-2xl border border-zinc-850">
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/10 z-10" />
              <img
                src={HERO_IMAGE}
                alt="Male and female fitness athletes training"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
                referrerPolicy="no-referrer"
                id="hero-visual-image"
              />
              
              {/* Overlaid Floating Indicator Badge */}
              <div className="absolute bottom-6 left-6 right-6 z-20 rounded-2xl border border-zinc-800 bg-zinc-950/80 p-4 backdrop-blur-md">
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-650 text-white">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-white">FiTMMA Professional Zone</h4>
                    <p className="font-sans text-[11px] text-zinc-400">Kerala's Premier Combat Strength Center</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2.2 Welcome Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" id="welcome-sec">
        <div className="rounded-3xl border border-zinc-850 bg-zinc-900/40 p-8 sm:p-12 lg:p-16 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-red-600/10 blur-3xl" />
          <div className="absolute -left-24 -bottom-24 h-48 w-48 rounded-full bg-red-900/5 blur-3xl" />

          <div className="max-w-3xl space-y-6 relative z-10">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-500">Welcome to FiTMMA</span>
            <h2 className="font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Where Fitness Meets Martial Arts
            </h2>
            <div className="h-1 w-20 bg-red-650 rounded" />
            <p className="font-sans text-base leading-relaxed text-zinc-300 sm:text-lg">
              Welcome to FiTMMA, where fitness meets martial arts. Our mission is to help individuals 
              improve their health, build strength, increase confidence, and achieve long-term 
              wellness through expert coaching and personalized training programs.
            </p>
            <p className="font-sans text-sm text-zinc-400 leading-relaxed">
              Whether your interest is professional MMA combat modeling, standard fat loss, functional structural recovery, or 
              self-defense tactics, our state-of-the-art facility provides the perfect atmosphere for growth.
            </p>
          </div>
        </div>
      </section>

      {/* 2.3 Highlights Section Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12" id="highlights-gym">
        <div className="flex flex-col space-y-3">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-500">The Specialties</span>
          <h2 className="font-sans text-2xl font-extrabold text-white sm:text-3xl">
            Why Train with FiTMMA?
          </h2>
          <p className="font-sans text-sm text-zinc-400 max-w-2xl">
            Every member undergoes tailored alignment reviews. Explore our elite support modules.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h, i) => {
            const IconComponent = h.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                onClick={h.action}
                className="group cursor-pointer rounded-2xl border border-zinc-850 bg-zinc-900/20 p-6 transition-all hover:-translate-y-1 hover:bg-zinc-900 hover:shadow-lg hover:shadow-black/30"
              >
                <div className="flex flex-col space-y-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all ${h.color}`}>
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-base font-bold text-white group-hover:text-red-500 transition-colors">
                      {h.title}
                    </h3>
                    <p className="mt-2 font-sans text-xs text-zinc-400 leading-relaxed">
                      {h.desc}
                    </p>
                  </div>
                  <div className="flex items-center space-x-1.5 font-sans text-[10px] font-bold uppercase tracking-wider text-zinc-500 group-hover:text-white pt-2 transition-colors">
                    <span>Learn More</span>
                    <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
