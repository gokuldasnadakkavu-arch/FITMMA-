import { useState } from 'react';
import { motion } from 'motion/react';
import { Dumbbell, Shield, Award, CheckCircle, ArrowRight } from 'lucide-react';
import { PROGRAM_CATEGORIES } from '../data';

interface ProgramsSectionProps {
  onNavigate: (section: string) => void;
}

export default function ProgramsSection({ onNavigate }: ProgramsSectionProps) {
  const [activeTab, setActiveTab] = useState<number>(0);

  // Icon mapper helper
  const getIcon = (name: string) => {
    switch (name) {
      case 'Dumbbell': return Dumbbell;
      case 'Shield': return Shield;
      case 'Award': return Award;
      default: return Dumbbell;
    }
  };

  // Detailed copy to expand items with rich educational context
  const getSubDetails = (item: string) => {
    switch (item) {
      case 'Beginner Fitness':
        return 'Cardiovascular stabilization, joint mobilization, and postural education to prepare your body safely.';
      case 'Strength Training':
        return 'Accredited barbell, powerlifting, and hypertrophy movements under strict weight guidelines.';
      case 'Functional Training':
        return 'Multi-planar metabolic work designed to optimize day-to-day stamina, flexibility, and dynamic power.';
      case 'Weight Loss Programs':
        return 'High-efficiency VO2 Max burning intervals combined with simple macronutrient progress guides.';
      case 'MMA Training':
        return 'Full combat coordination: grappling transitions, wrestling setups, and striking tactics.';
      case 'Self-Defense':
        return 'Real-world threat assessment, escape mechanisms, and situational awareness drills.';
      case 'Kickboxing':
        return 'High-intensity hand combos, high kicks, knees, elbows, and rhythmic speed work.';
      case 'Fitness Combat Training':
        return 'No-contact punching bag conditioning designed to maximize caloric output while learning rhythm.';
      case "Women's Fitness":
        return 'Bone density optimization, strength building, and athletic conditioning in a welcoming space.';
      case 'Student Fitness':
        return 'Specialized budget pricing for high school and university students to build healthy habits early.';
      case 'Senior Fitness':
        return 'Low-impact muscle rentention, balance improvement, and joint lubrication protocols.';
      case 'Personal Training':
        return 'Private 1-on-1 bio-mechanical coaching customized explicitly around your lifestyle constraints.';
      default:
        return 'Custom training protocol calibrated for safe, sustainable athletic growth.';
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      
      {/* Intro */}
      <div className="flex flex-col space-y-3 text-left">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-500">Training Catalog</span>
        <h2 className="font-sans text-3xl font-extrabold text-white sm:text-4xl">
          Accredited Gym Programs
        </h2>
        <div className="h-1 w-20 bg-red-650 rounded" />
        <p className="font-sans text-sm text-zinc-400 max-w-2xl leading-relaxed">
          From establishing initial structural competence to mastering advanced mixed martial arts cage tactics, find the exact path for your fitness journey.
        </p>
      </div>

      {/* Tabs Selector row */}
      <div className="flex flex-wrap border-b border-zinc-850 gap-1 sm:gap-2">
        {PROGRAM_CATEGORIES.map((cat, idx) => {
          const Icon = getIcon(cat.iconName);
          const isSelected = activeTab === idx;
          return (
            <button
              key={idx}
              id={`prog-tab-${idx}`}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center space-x-2.5 px-5 py-4 font-sans text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all border-b-2 -mb-[2px] ${
                isSelected 
                  ? 'border-red-500 text-white bg-zinc-900/45' 
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{cat.title}</span>
            </button>
          );
        })}
      </div>

      {/* Selected program items grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
        {PROGRAM_CATEGORIES[activeTab].items.map((item, id) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: id * 0.05 }}
            className="flex flex-col justify-between rounded-2xl border border-zinc-850 bg-zinc-900/20 p-8 hover:border-red-500/20 hover:bg-zinc-900 transition-all group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-zinc-500">
                  {PROGRAM_CATEGORIES[activeTab].title} • MODULE 0{id + 1}
                </span>
                <CheckCircle className="h-4 w-4 text-red-500" />
              </div>
              
              <h3 className="font-sans text-lg font-bold text-white group-hover:text-red-500 transition-colors">
                {item}
              </h3>
              
              <p className="font-sans text-sm text-zinc-400 leading-relaxed">
                {getSubDetails(item)}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-850/50 flex items-center justify-between">
              <span className="font-sans text-xs text-zinc-500 font-medium">Next intake: Weekly Monday</span>
              <button
                id={`prog-btn-reg-${id}`}
                onClick={() => onNavigate('admission')}
                className="flex items-center space-x-1.5 font-sans text-xs font-bold uppercase tracking-widest text-red-500 hover:text-white transition-colors"
                aria-label={`Register for ${item}`}
              >
                <span>Register Direct</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick advice bar */}
      <div className="rounded-2xl border border-zinc-900 bg-zinc-950 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
        <div>
          <h4 className="font-sans text-sm font-bold text-white">Unsure which program matches your current physical benchmark?</h4>
          <p className="font-sans text-xs text-zinc-400 mt-1">Book an obligation-free 20-minute physical mobility assessment with our head trainers.</p>
        </div>
        <button
          id="prog-btn-assess-cta"
          onClick={() => onNavigate('admission')}
          className="rounded-full bg-zinc-900 border border-zinc-800 px-6 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-zinc-200 hover:bg-zinc-800 hover:text-white transition-all shrink-0"
        >
          Book Mobility Assessment
        </button>
      </div>

    </div>
  );
}
