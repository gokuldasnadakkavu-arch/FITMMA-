import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Phone, Dumbbell, Award, MapPin, Calendar, Users, FileText, CheckSquare, Image as ImageIcon, Info, HelpCircle } from 'lucide-react';
import { EMBLEM_IMAGE } from '../data';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onJoinClick: () => void;
  onBookClick: () => void;
}

export default function Header({ activeSection, setActiveSection, onJoinClick, onBookClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  type NavItem = {
    id: string;
    label: string;
    icon: typeof Menu;
    category?: 'core' | 'records' | 'about';
  };

  const menuItems: NavItem[] = [
    { id: 'home', label: 'Home', icon: Dumbbell, category: 'core' },
    { id: 'programs', label: 'Programs', icon: Award, category: 'core' },
    { id: 'workouts', label: 'Workout Plans', icon: CheckSquare, category: 'core' },
    { id: 'members', label: 'Members', icon: Users, category: 'records' },
    { id: 'admission', label: 'Admission Register', icon: FileText, category: 'records' },
    { id: 'attendance', label: 'Attendance Check', icon: Calendar, category: 'records' },
    { id: 'events', label: 'Events & Challenges', icon: Calendar, category: 'core' },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon, category: 'about' },
    { id: 'about', label: 'About Us', icon: Info, category: 'about' },
    { id: 'location', label: 'Location Map', icon: MapPin, category: 'about' },
    { id: 'contact', label: 'Contact Us', icon: Phone, category: 'about' },
  ];

  const handleNav = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <div 
          onClick={() => handleNav('home')} 
          className="group flex cursor-pointer items-center space-x-2.5"
          id="hdr-logo-container"
        >
          <img 
            src={EMBLEM_IMAGE} 
            alt="FiTMMA Logo" 
            className="h-11 w-11 rounded-lg object-contain transition-transform group-hover:scale-105" 
            referrerPolicy="no-referrer"
          />
          <span className="font-sans text-xl font-extrabold uppercase tracking-wider">
            <span className="bg-gradient-to-r from-[#7b219e] to-[#bd1b9e] bg-clip-text text-transparent">FiT</span>
            <span className="bg-gradient-to-r from-[#bd1b9e] via-[#e1245c] to-[#f05c2a] bg-clip-text text-transparent">MMA</span>
          </span>
        </div>

        {/* Desktop Quick Nav Menu (Top 5 essential items) */}
        <nav className="hidden lg:flex items-center space-x-6">
          {menuItems.slice(0, 5).map((item) => (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => handleNav(item.id)}
              className={`relative px-1 py-2 font-sans text-sm font-medium tracking-wide uppercase transition-colors ${
                activeSection === item.id 
                  ? 'text-red-500' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div 
                  layoutId="activeUnderline"
                  className="absolute bottom-0 left-0 h-0.5 w-full bg-red-500" 
                />
              )}
            </button>
          ))}
        </nav>

        {/* Header Actions Buttons */}
        <div className="hidden sm:flex items-center space-x-4">
          <button 
            id="hdr-btn-assess"
            onClick={onBookClick}
            className="rounded-full border border-zinc-700 bg-zinc-900/60 px-4 py-2 font-sans text-xs font-semibold uppercase tracking-wider text-zinc-300 transition-all hover:bg-zinc-800 hover:text-white"
          >
            Free Assessment
          </button>
          <button 
            id="hdr-btn-join"
            onClick={onJoinClick}
            className="flex items-center space-x-1.5 rounded-full bg-red-600 px-5 py-2 font-sans text-xs font-semibold uppercase tracking-wider text-white shadow-lg transition-all hover:bg-red-700 hover:shadow-red-900/30 active:scale-95"
          >
            <span>Join Now</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Global Nav Menu Open Trigger */}
        <div className="flex items-center space-x-3">
          <button
            id="menu-toggle-btn"
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300 transition-all hover:bg-zinc-800 hover:text-white focus:outline-none"
            aria-label="Open global directory"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Global Slide-In Drawer Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop backing */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm"
              id="menu-backdrop"
            />

            {/* Content Drawer panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 150 }}
              className="fixed inset-y-0 right-0 z-50 w-full max-w-sm border-l border-zinc-850 bg-zinc-950 p-6 shadow-2xl sm:p-8"
              id="menu-drawer"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  {/* Close and Header Logo row */}
                  <div className="flex items-center justify-between border-b border-zinc-850 pb-5">
                    <div className="flex items-center space-x-2">
                      <img 
                        src={EMBLEM_IMAGE} 
                        alt="FiTMMA Logo" 
                        className="h-8 w-8 rounded object-contain" 
                        referrerPolicy="no-referrer"
                      />
                      <span className="font-sans text-lg font-extrabold uppercase tracking-wider">
                        <span className="bg-gradient-to-r from-[#7b219e] to-[#bd1b9e] bg-clip-text text-transparent">FiT</span>
                        <span className="bg-gradient-to-r from-[#bd1b9e] via-[#e1245c] to-[#f05c2a] bg-clip-text text-transparent">MMA</span>
                      </span>
                    </div>
                    <button
                      id="close-drawer-btn"
                      onClick={() => setIsOpen(false)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Nav links categorized rows */}
                  <div className="mt-8 space-y-6">
                    <div>
                      <h4 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-500 mb-3">Core Pages</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {menuItems.filter(i => i.category === 'core').map((item) => {
                          const Icon = item.icon;
                          const isSelected = activeSection === item.id;
                          return (
                            <button
                              key={item.id}
                              id={`drawer-nav-${item.id}`}
                              onClick={() => handleNav(item.id)}
                              className={`flex items-center space-x-3 rounded-lg px-4 py-2.5 text-left transition-all ${
                                isSelected 
                                  ? 'bg-red-950/40 text-red-400 border border-red-900/30' 
                                  : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                              }`}
                            >
                              <Icon className="h-4 w-4 shrink-0" />
                              <span className="font-sans text-sm font-medium">{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-500 mb-3">Members Zone</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {menuItems.filter(i => i.category === 'records').map((item) => {
                          const Icon = item.icon;
                          const isSelected = activeSection === item.id;
                          return (
                            <button
                              key={item.id}
                              id={`drawer-nav-${item.id}`}
                              onClick={() => handleNav(item.id)}
                              className={`flex items-center space-x-3 rounded-lg px-4 py-2.5 text-left transition-all ${
                                isSelected 
                                  ? 'bg-red-950/40 text-red-400 border border-red-900/30' 
                                  : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                              }`}
                            >
                              <Icon className="h-4 w-4 shrink-0" />
                              <span className="font-sans text-sm font-medium">{item.label}</span>
                            </button>
                          );
                        })}
                        {/* Highlights New Membership link (requested in requirements) */}
                        <button
                          id="drawer-nav-new-membership"
                          onClick={() => handleNav('admission')}
                          className="flex items-center justify-between rounded-lg bg-zinc-900 px-4 py-2.5 text-left border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 transition-all text-zinc-200"
                        >
                          <div className="flex items-center space-x-3">
                            <Award className="h-4 w-4 text-amber-500 shrink-0" />
                            <span className="font-sans text-sm font-medium">New Membership</span>
                          </div>
                          <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-amber-400">Join</span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-500 mb-3">Gym Directory</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {menuItems.filter(i => i.category === 'about').map((item) => {
                          const Icon = item.icon;
                          const isSelected = activeSection === item.id;
                          return (
                            <button
                              key={item.id}
                              id={`drawer-nav-${item.id}`}
                              onClick={() => handleNav(item.id)}
                              className={`flex items-center space-x-3 rounded-lg px-4 py-2.5 text-left transition-all ${
                                isSelected 
                                  ? 'bg-red-950/40 text-red-400 border border-red-900/30' 
                                  : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                              }`}
                            >
                              <Icon className="h-4 w-4 shrink-0" />
                              <span className="font-sans text-sm font-medium">{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Foot element */}
                <div className="border-t border-zinc-900 pt-5">
                  <div className="flex items-center space-x-3 rounded-xl bg-zinc-900 p-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-800">
                      <Phone className="h-4 w-4 text-green-500" />
                    </div>
                    <div>
                      <p className="font-sans text-xs text-zinc-400 font-medium">Inquiries & Support</p>
                      <p className="font-sans text-sm font-bold text-zinc-100">+91 6238167371</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
