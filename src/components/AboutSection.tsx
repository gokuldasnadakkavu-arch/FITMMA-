import { motion } from 'motion/react';
import { Target, Heart, Eye } from 'lucide-react';

export default function AboutSection() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-16">
      
      {/* Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6 text-left">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-500">Why We Exist</span>
          <h2 className="font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Empowering Kerala Through Professional Combat Fitness
          </h2>
          <div className="h-1 w-20 bg-red-650 rounded" />
          <p className="font-sans text-base leading-relaxed text-zinc-300">
            FiTMMA is a complete fitness and martial arts training center dedicated to helping members 
            lead healthier and stronger lives. Our experienced trainers evaluate individual fitness levels, 
            identify weaknesses, and design customized programs for sustainable results.
          </p>
          <p className="font-sans text-sm leading-relaxed text-zinc-400">
            Located in the heart of Nadakkavu, Kerala, we combine modern biomechanical strength equipment 
            with century-old martial arts wisdom. Whether you are learning your first punch or mastering 
            high-volume deadlifts, FiTMMA is your absolute athletic companion.
          </p>
        </div>

        {/* Dynamic Badge/Quote Panel */}
        <div className="lg:col-span-6 rounded-2xl border border-zinc-850 bg-gradient-to-br from-zinc-900 to-zinc-950 p-8 text-left space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 h-32 w-32 bg-red-650/5 rounded-full blur-2xl" />
          
          <span className="font-mono text-[10px] font-bold tracking-wider text-red-500">A NOTE FROM OUR HEAD COACH</span>
          <blockquote className="font-sans text-lg md:text-xl font-medium italic text-zinc-200">
            "We do not build templates. We build people. The ultimate battle is always within yourself, 
            and our mission is to hand you the armor."
          </blockquote>
          
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-full bg-red-600 flex items-center justify-center font-black text-white">
              S
            </div>
            <div>
              <p className="font-sans text-sm font-bold text-white">Shaji Nadakkavu</p>
              <p className="font-sans text-xs text-zinc-500">Founder & Head MMA Coach</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Row */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Vision Component */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-zinc-850 bg-zinc-900/10 p-8 sm:p-10 text-left space-y-4 hover:border-red-500/20 transition-all"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-600/10 text-red-500">
            <Eye className="h-6 w-6" />
          </div>
          <h3 className="font-sans text-xl font-bold text-white">Our Vision</h3>
          <p className="font-sans text-sm leading-relaxed text-zinc-400">
            To build a healthier and stronger community through fitness and martial arts. We aim to inspire a durable lifestyle culture that prioritizes posture, metabolic capability, and high psychological confidence across Kerala.
          </p>
        </motion.div>

        {/* Mission Component */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-zinc-850 bg-zinc-900/10 p-8 sm:p-10 text-left space-y-4 hover:border-red-500/20 transition-all"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-600/10 text-red-500">
            <Target className="h-6 w-6" />
          </div>
          <h3 className="font-sans text-xl font-bold text-white">Our Mission</h3>
          <p className="font-sans text-sm leading-relaxed text-zinc-400">
            To provide professional training, motivation, and support for every member's fitness journey. We commit to structured assessments, certified guidance, and inclusive scaling options for safe biomechanical progression.
          </p>
        </motion.div>

      </section>

      {/* Value Pillars section */}
      <section className="space-y-8 pt-8 border-t border-zinc-900">
        <div className="text-center space-y-2">
          <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-zinc-500">OUR FOUNDATIONS</span>
          <h3 className="font-sans text-2xl font-extrabold text-white">The FiTMMA Quality Grid</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="space-y-2 p-5 border border-zinc-900 rounded-xl bg-zinc-950/40">
            <h4 className="font-sans text-sm font-bold text-red-500">1. Certified Science</h4>
            <p className="font-sans text-xs text-zinc-400">No guesswork. Every protocol is based on kinesiology and injury-resistance safety grids.</p>
          </div>
          <div className="space-y-2 p-5 border border-zinc-900 rounded-xl bg-zinc-950/40">
            <h4 className="font-sans text-sm font-bold text-red-500">2. Real Fighting Spirit</h4>
            <p className="font-sans text-xs text-zinc-400">Combat martial arts teach incredible mental composure, focus, and strategic self-control.</p>
          </div>
          <div className="space-y-2 p-5 border border-zinc-900 rounded-xl bg-zinc-950/40">
            <h4 className="font-sans text-sm font-bold text-red-500">3. Welcoming Space</h4>
            <p className="font-sans text-xs text-zinc-400">All levels are highly celebrated. From complete beginners block to professional fight team ranks.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
