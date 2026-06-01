import { Dumbbell, Shield, ArrowUp, Instagram, Facebook, Youtube, MessageCircle, MapPin } from 'lucide-react';
import { EMBLEM_IMAGE } from '../data';

interface FooterProps {
  onNavigate: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-900 bg-zinc-950 text-left font-sans text-xs text-zinc-500">
      
      {/* Primary columns */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex cursor-pointer items-center space-x-2.5" onClick={() => onNavigate('home')}>
              <img 
                src={EMBLEM_IMAGE} 
                alt="FiTMMA Emblem" 
                className="h-10 w-10 rounded object-contain" 
                referrerPolicy="no-referrer"
              />
              <span className="font-sans text-lg font-extrabold uppercase tracking-wider">
                <span className="bg-gradient-to-r from-[#7b219e] to-[#bd1b9e] bg-clip-text text-transparent">FiT</span>
                <span className="bg-gradient-to-r from-[#bd1b9e] via-[#e1245c] to-[#f05c2a] bg-clip-text text-transparent">MMA</span>
              </span>
            </div>
            
            <p className="font-sans text-xs text-zinc-400 leading-relaxed max-w-sm">
              Professional Mixed Martial Arts, accredited biomechanics strength conditioning coordinates, and tailored metabolic fat burning. Train under certified combat athletes in Nadakkavu, Kerala.
            </p>

            <p className="font-sans text-[10px] text-zinc-650 font-medium leading-normal">
              REGISTRATION ID: FTM-MAL-2024-KRL
            </p>
          </div>

          {/* Quick links directory */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-[9px] font-bold uppercase tracking-widest text-red-500">Directory Links</h4>
            <div className="grid grid-cols-2 gap-2 text-zinc-400">
              <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors text-left py-0.5">Home</button>
              <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors text-left py-0.5">About Us</button>
              <button onClick={() => onNavigate('programs')} className="hover:text-white transition-colors text-left py-0.5">Programs</button>
              <button onClick={() => onNavigate('workouts')} className="hover:text-white transition-colors text-left py-0.5">Workouts</button>
              <button onClick={() => onNavigate('members')} className="hover:text-white transition-colors text-left py-0.5">Members</button>
              <button onClick={() => onNavigate('events')} className="hover:text-white transition-colors text-left py-0.5">Events</button>
              <button onClick={() => onNavigate('location')} className="hover:text-white transition-colors text-left py-0.5">Location</button>
              <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors text-left py-0.5">Contact</button>
            </div>
          </div>

          {/* Hot coordinates */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-[9px] font-bold uppercase tracking-widest text-red-500">Core Contact</h4>
            <ul className="space-y-3 text-zinc-400">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-zinc-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">FiTMMA Gym, 455A, Nadakkavu, Udinur P.O, Kerala 671310</span>
              </li>
              <li>
                <span className="font-mono text-[9px] text-zinc-550 block">RECEPTION MOBILE</span>
                <span className="font-sans text-sm font-bold text-zinc-200">+91 6238167371</span>
              </li>
              <li>
                <span className="font-mono text-[9px] text-zinc-550 block">SUPPORT EMAIL</span>
                <span className="font-sans text-xs font-bold text-zinc-300">fitmma.fitness@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Tagline row split and action */}
        <div className="mt-12 pt-6 border-t border-zinc-90 w-full border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <p className="font-sans text-zinc-400 font-bold tracking-wide uppercase">
              "Train Hard. Stay Strong. Live Healthy."
            </p>
            <p className="text-[10px] text-zinc-600">
              © 2026 FiTMMA Gym. All rights reserved. Built for professional fitness. 
            </p>
          </div>

          <button
            id="footer-scroll-top-btn"
            onClick={scrollToTop}
            className="rounded-full bg-zinc-900 border border-zinc-800 p-2.5 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer shrink-0"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

      </div>

    </footer>
  );
}
