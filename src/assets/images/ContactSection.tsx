import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, Instagram, Facebook, Youtube, MessageCircle, Send, Check } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 4000);
  };

  const socialLinks = [
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/fitmma_gym?igsh=aXRuODE5aWQzZTdq',
      icon: Instagram,
      color: 'hover:text-pink-500 hover:border-pink-500/30'
    },
    {
      name: 'Facebook',
      url: 'https://facebook.com',
      icon: Facebook,
      color: 'hover:text-blue-500 hover:border-blue-500/30'
    },
    {
      name: 'YouTube',
      url: 'https://youtube.com',
      icon: Youtube,
      color: 'hover:text-red-500 hover:border-red-500/30'
    },
    {
      name: 'WhatsApp',
      url: 'https://wa.me/916238167371',
      icon: MessageCircle,
      color: 'hover:text-emerald-500 hover:border-emerald-500/30'
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      
      {/* Intro */}
      <div className="flex flex-col space-y-3 text-left">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-500">Inquiry Desk</span>
        <h2 className="font-sans text-3xl font-extrabold text-white sm:text-4xl">
          Get in Touch
        </h2>
        <div className="h-1 w-20 bg-red-650 rounded" />
        <p className="font-sans text-sm text-zinc-400 max-w-2xl leading-relaxed">
          Have customized scheduling questions or special senior/student corporate requests? Drop our reception a line. Our coach will follow back inside 12 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* Left Column Contact Cards */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6 text-left">
          
          <div className="rounded-2xl border border-zinc-850 bg-gradient-to-br from-zinc-900/30 to-zinc-950 p-6 sm:p-8 space-y-8">
            
            <div className="space-y-4">
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-red-500">DIRECT DIRECTORIES</span>
              
              <div className="space-y-4">
                <a 
                  href="tel:+916238167371" 
                  className="flex items-center space-x-3 text-zinc-300 hover:text-white transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800">
                    <Phone className="h-5 w-5 text-red-500" />
                  </div>
                  <div>
                    <span className="font-sans text-[11px] text-zinc-500 block font-medium">CALL DIRECTLY</span>
                    <span className="font-sans text-sm font-bold">+91 6238167371</span>
                  </div>
                </a>

                <a 
                  href="mailto:fitmma.fitness@gmail.com" 
                  className="flex items-center space-x-3 text-zinc-300 hover:text-white transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800">
                    <Mail className="h-5 w-5 text-red-500" />
                  </div>
                  <div>
                    <span className="font-sans text-[11px] text-zinc-500 block font-medium">EMAIL ENVOY</span>
                    <span className="font-sans text-sm font-bold">fitmma.fitness@gmail.com</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Social channels */}
            <div className="space-y-4 border-t border-zinc-900 pt-6">
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-red-500">DIGITAL REACHES</span>
              
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((soc) => {
                  const Icon = soc.icon;
                  return (
                    <a
                      key={soc.name}
                      href={soc.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`flex items-center space-x-2.5 rounded-xl border border-zinc-900 bg-zinc-950 p-3 text-xs font-semibold text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all ${soc.color}`}
                      id={`soc-btn-${soc.name.toLowerCase()}`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{soc.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Tagline Card */}
          <div className="rounded-2xl border border-zinc-900 bg-zinc-950 p-6 flex flex-col justify-center text-center space-y-2 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-red-650" />
            <span className="font-sans text-base font-extrabold italic text-zinc-100 italic tracking-wider uppercase">
              "Train Hard. Stay Strong. Live Healthy."
            </span>
            <span className="font-mono text-[10px] text-zinc-500 font-bold tracking-widest">
              FiTMMA INDEPENDENT QUALITY EST. 2024
            </span>
          </div>

        </div>

        {/* Right Column Inquiry form */}
        <div className="lg:col-span-7 rounded-2xl border border-zinc-850 bg-gradient-to-br from-zinc-900/30 to-zinc-950 p-6 sm:p-8 flex flex-col justify-between">
          <form onSubmit={handleContactSubmit} className="space-y-5">
            
            <h3 className="font-sans text-base font-bold text-white pb-3 border-b border-zinc-900">
              Send an Offline Ticket
            </h3>

            {success && (
              <motion.div 
                initial={{ opacity: 0, y: -5 }} 
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-green-950 bg-green-950/25 p-4 text-green-400 font-sans text-xs flex items-center space-x-2.5"
                id="contact-form-success"
              >
                <Check className="h-4 w-4 shrink-0" />
                <span className="font-medium">Ticket submitted successfully! Our assistant trainer will email you coordinates shortly.</span>
              </motion.div>
            )}

            <div className="space-y-2">
              <label className="font-sans text-xs font-semibold text-zinc-400">Full Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Anand R."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-zinc-850 bg-zinc-900 px-4 py-3 font-sans text-xs text-white focus:outline-none focus:border-red-500"
                id="contact-input-name"
              />
            </div>

            <div className="space-y-2">
              <label className="font-sans text-xs font-semibold text-zinc-400">Email Address</label>
              <input
                type="email"
                required
                placeholder="e.g. anand@outlook.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-zinc-850 bg-zinc-900 px-4 py-3 font-sans text-xs text-white focus:outline-none focus:border-red-500"
                id="contact-input-email"
              />
            </div>

            <div className="space-y-2">
              <label className="font-sans text-xs font-semibold text-zinc-400">Inquiry Message</label>
              <textarea
                required
                rows={4}
                placeholder="Provide details of your athletic capabilities or schedule requests..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl border border-zinc-850 bg-zinc-900 px-4 py-3 font-sans text-xs text-white focus:outline-none focus:border-red-500"
                id="contact-input-message"
              />
            </div>

            <button
              type="submit"
              id="contact-btn-submit"
              className="w-full rounded-xl bg-red-600 hover:bg-red-700 py-3 font-sans text-xs font-bold uppercase tracking-widest text-white transition-all flex items-center justify-center space-x-2 shadow-lg"
            >
              <span>Transmit Ticket</span>
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
