import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeSection from './components/HomeSection';
import AboutSection from './components/AboutSection';
import ProgramsSection from './components/ProgramsSection';
import WorkoutsSection from './components/WorkoutsSection';
import MembersSection from './components/MembersSection';
import AdmissionSection from './components/AdmissionSection';
import AttendanceSection from './components/AttendanceSection';
import EventsSection from './components/EventsSection';
import GallerySection from './components/GallerySection';
import LocationSection from './components/LocationSection';
import ContactSection from './components/ContactSection';

import { MOCK_MEMBERS, EVENTS } from './data';
import { Member, AttendanceLog, GymEvent } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [members, setMembers] = useState<Member[]>([]);
  const [attendanceLogs, setAttendanceLogs] = useState<AttendanceLog[]>([]);
  const [events, setEvents] = useState<GymEvent[]>([]);
  const [activeMemberMobile, setActiveMemberMobile] = useState<string | null>(null);

  // Initialize and load persistent local states 
  useEffect(() => {
    // 1. Members state register
    const storedMembers = localStorage.getItem('fitmma_members');
    let loadedMembers: Member[] = [];
    if (storedMembers) {
      loadedMembers = JSON.parse(storedMembers);
    } else {
      loadedMembers = MOCK_MEMBERS;
      localStorage.setItem('fitmma_members', JSON.stringify(MOCK_MEMBERS));
    }
    setMembers(loadedMembers);

    // 2. Select default login session ("Gokul Das") for high immediate fidelity
    const storedActive = localStorage.getItem('fitmma_active_mobile');
    if (storedActive) {
      setActiveMemberMobile(storedActive);
    } else {
      setActiveMemberMobile('6238167371'); // Gokul Das
      localStorage.setItem('fitmma_active_mobile', '6238167371');
    }

    // 3. Attendance Logs
    const storedLogs = localStorage.getItem('fitmma_attendance');
    if (storedLogs) {
      setAttendanceLogs(JSON.parse(storedLogs));
    } else {
      // Seed nice historic logs
      const seedLogs: AttendanceLog[] = [
        { id: 'att-1', memberMobile: '6238167371', memberName: 'Gokul Das', date: '2026-05-12', time: '06:30 AM', workoutType: 'MMA Combat Sparring' },
        { id: 'att-2', memberMobile: '6238167371', memberName: 'Gokul Das', date: '2026-05-15', time: '07:00 AM', workoutType: 'Heavy Barbell Strength' },
        { id: 'att-3', memberMobile: '6238167371', memberName: 'Gokul Das', date: '2026-05-18', time: '06:15 AM', workoutType: 'Cardio Core Circuit' },
        { id: 'att-4', memberMobile: '9876543210', memberName: 'Anjali Nair', date: '2026-05-24', time: '05:45 PM', workoutType: 'Metabolic Fat Burning Cardio' },
        { id: 'att-5', memberMobile: '6238167371', memberName: 'Gokul Das', date: '2026-05-25', time: '06:30 AM', workoutType: 'MMA Combat Sparring' },
        { id: 'att-6', memberMobile: '6238167371', memberName: 'Gokul Das', date: '2026-05-28', time: '07:12 AM', workoutType: 'General Custom Training' },
      ];
      setAttendanceLogs(seedLogs);
      localStorage.setItem('fitmma_attendance', JSON.stringify(seedLogs));
    }

    // 4. Events database state
    const storedEvents = localStorage.getItem('fitmma_events');
    if (storedEvents) {
      setEvents(JSON.parse(storedEvents));
    } else {
      setEvents(EVENTS);
      localStorage.setItem('fitmma_events', JSON.stringify(EVENTS));
    }
  }, []);

  // Update central state utility
  const saveMembersToStorage = (updatedList: Member[]) => {
    setMembers(updatedList);
    localStorage.setItem('fitmma_members', JSON.stringify(updatedList));
  };

  const saveEventsToStorage = (updatedList: GymEvent[]) => {
    setEvents(updatedList);
    localStorage.setItem('fitmma_events', JSON.stringify(updatedList));
  };

  // Actions
  const handleSelectMember = (mobile: string) => {
    setActiveMemberMobile(mobile);
    localStorage.setItem('fitmma_active_mobile', mobile);
  };

  const handleRegisterSuccess = (newMember: Member) => {
    const updated = [...members, newMember];
    saveMembersToStorage(updated);
    
    // Set active login to new member
    setActiveMemberMobile(newMember.mobile);
    localStorage.setItem('fitmma_active_mobile', newMember.mobile);
    
    // Navigate straight to dashboard
    setActiveSection('members');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleActivatePlan = (mobile: string, planId: string) => {
    const updated = members.map(m => {
      if (m.mobile === mobile) {
        // Increment history to simulate dynamic chart update with new plan activation
        const latestHistory = m.progressHistory[m.progressHistory.length - 1];
        const newHistory = {
          date: new Date().toISOString().split('T')[0],
          weight: latestHistory.weight - 0.5, // simulate fat loss progress
          bodyFat: Number((latestHistory.bodyFat - 0.4).toFixed(1)),
          strengthScore: Math.min(100, latestHistory.strengthScore + 5),
          mmaScore: Math.min(100, latestHistory.mmaScore + 4),
        };
        return {
          ...m,
          activePlanId: planId,
          progressHistory: [...m.progressHistory, newHistory],
        };
      }
      return m;
    });
    saveMembersToStorage(updated);
  };

  const handleCheckIn = (mobile: string, workoutType: string): { success: boolean; message: string; name?: string } => {
    const matchMember = members.find(m => m.mobile === mobile);
    if (!matchMember) {
      return { success: false, message: 'This mobile number is not registered. Please register over in the Admission section!' };
    }

    // Assemble new attendance record log
    const todayStr = new Date().toISOString().split('T')[0];
    const newLog: AttendanceLog = {
      id: `att-${Date.now()}`,
      memberMobile: mobile,
      memberName: matchMember.name,
      date: todayStr,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      workoutType: workoutType,
    };

    const updatedLogs = [...attendanceLogs, newLog];
    setAttendanceLogs(updatedLogs);
    localStorage.setItem('fitmma_attendance', JSON.stringify(updatedLogs));

    // Update member session log count
    const updatedMembers = members.map(m => {
      if (m.mobile === mobile) {
        return {
          ...m,
          attendanceCount: m.attendanceCount + 1,
        };
      }
      return m;
    });
    saveMembersToStorage(updatedMembers);

    // Swap active login session view
    setActiveMemberMobile(mobile);
    localStorage.setItem('fitmma_active_mobile', mobile);

    return { success: true, message: 'Checked in successfully!', name: matchMember.name };
  };

  const handleRSVP = (eventId: string, mobile: string): { success: boolean; message: string } => {
    const matchMember = members.find(m => m.mobile === mobile);
    if (!matchMember) {
      return { success: false, message: 'Must be registered to RSVP! Register first in the Admission section.' };
    }

    const matchEvent = events.find(e => e.id === eventId);
    if (!matchEvent) {
      return { success: false, message: 'Event not found.' };
    }

    if (matchEvent.registeredMobiles.includes(mobile)) {
      return { success: false, message: 'You have already locked a spot for this challenge!' };
    }

    if (matchEvent.spotsLeft <= 0) {
      return { success: false, message: 'Sorry, this event holds no more booking spaces.' };
    }

    // Update event spots and list
    const updatedEvents = events.map(e => {
      if (e.id === eventId) {
        return {
          ...e,
          spotsLeft: e.spotsLeft - 1,
          registeredMobiles: [...e.registeredMobiles, mobile],
        };
      }
      return e;
    });
    saveEventsToStorage(updatedEvents);

    return { success: true, message: `Spot reserved successfully! See you on ${matchEvent.date}!` };
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col justify-between" id="applet-body-root">
      
      {/* Dynamic Header */}
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onJoinClick={() => setActiveSection('admission')}
        onBookClick={() => setActiveSection('admission')}
      />

      {/* Main View Container */}
      <main className="flex-grow w-full relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {activeSection === 'home' && <HomeSection onNavigate={setActiveSection} />}
            {activeSection === 'about' && <AboutSection />}
            {activeSection === 'programs' && <ProgramsSection onNavigate={setActiveSection} />}
            {activeSection === 'workouts' && (
              <WorkoutsSection
                activeMemberMobile={activeMemberMobile}
                onActivatePlan={handleActivatePlan}
                registeredMobiles={members.map(m => ({ name: m.name, mobile: m.mobile }))}
                onNavigate={setActiveSection}
              />
            )}
            {activeSection === 'members' && (
              <MembersSection
                members={members}
                activeMemberMobile={activeMemberMobile}
                onSelectMember={handleSelectMember}
                onNavigate={setActiveSection}
              />
            )}
            {activeSection === 'admission' && <AdmissionSection onRegisterSuccess={handleRegisterSuccess} />}
            {activeSection === 'attendance' && (
              <AttendanceSection
                logs={attendanceLogs}
                onCheckIn={handleCheckIn}
                registeredMobiles={members.map(m => ({ name: m.name, mobile: m.mobile }))}
              />
            )}
            {activeSection === 'events' && (
              <EventsSection
                events={events}
                onRSVP={handleRSVP}
                registeredMobiles={members.map(m => ({ name: m.name, mobile: m.mobile }))}
              />
            )}
            {activeSection === 'gallery' && <GallerySection />}
            {activeSection === 'location' && <LocationSection />}
            {activeSection === 'contact' && <ContactSection />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <Footer onNavigate={setActiveSection} />

    </div>
  );
}
