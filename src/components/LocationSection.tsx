import { MapPin, Phone, MessageCircle, Clock, Navigation } from 'lucide-react';

export default function LocationSection() {
  const addressLine = "FiTMMA Gym, 455A, Nadakkavu, Udinur P.O, Nadakkavu, Kerala 671310";

  const timingRows = [
    { day: 'Monday - Friday', time: '05:30 AM - 09:30 PM' },
    { day: 'Saturday', time: '05:30 AM - 08:30 PM' },
    { day: 'Sunday', time: '06:00 AM - 10:00 AM (Special Workshop)' },
  ];

  // Helper to open Maps
  const handleOpenMaps = () => {
    window.open(`https://maps.google.com/?q=${encodeURIComponent(addressLine)}`, '_blank');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      
      {/* Intro */}
      <div className="flex flex-col space-y-3 text-left">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-500">Location & Hours</span>
        <h2 className="font-sans text-3xl font-extrabold text-white sm:text-4xl">
          Where to Find Us 
        </h2>
        <div className="h-1 w-20 bg-red-650 rounded" />
        <p className="font-sans text-sm text-zinc-400 max-w-2xl leading-relaxed">
          Located in Udinur, Nadakkavu, Kerala. Visit our state of the art cage ring, heavy barbell sets, and functional turf training area.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* Left Column: Address Card & Hours */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6 text-left">
          
          <div className="rounded-2xl border border-zinc-850 bg-gradient-to-br from-zinc-900/30 to-zinc-950 p-6 sm:p-8 space-y-6">
            
            <div className="space-y-4">
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-red-500">HEADQUARTERS</span>
              <div className="flex items-start space-x-3.5">
                <MapPin className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-sans text-base font-bold text-white">FiTMMA Gym Nadakkavu</h4>
                  <p className="font-sans text-sm text-zinc-400 mt-1 leading-relaxed">
                    Fitmma fitness training, Gym, 455A, Nadakkavu, Udinur P.O, Nadakkavu, Kerala 671310
                  </p>
                </div>
              </div>
            </div>

            {/* Timings log */}
            <div className="space-y-4 border-t border-zinc-900 pt-5">
              <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-white flex items-center space-x-2">
                <Clock className="h-4 w-4 text-red-500" />
                <span>Operating Timings</span>
              </h4>
              
              <div className="space-y-2.5">
                {timingRows.map((tr, idx) => (
                  <div key={idx} className="flex justify-between font-sans text-xs border-b border-zinc-900 pb-2 last:border-0 last:pb-0">
                    <span className="text-zinc-500 font-medium">{tr.day}</span>
                    <span className="font-mono text-zinc-205 text-zinc-300 font-semibold">{tr.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp Integration Block */}
            <div className="border-t border-zinc-900 pt-5 space-y-4">
              <p className="font-sans text-xs text-zinc-400 leading-normal">
                Have questions regarding direct student discounts or admission slots? Ping on WhatsApp immediately for rapid feedback:
              </p>
              
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://wa.me/916238167371"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-white transition-all shadow-md hover:shadow-emerald-950/20 active:scale-95"
                  id="loc-whatsapp-btn"
                >
                  <MessageCircle className="h-4.5 w-4.5 fill-white text-emerald-600" />
                  <span>WhatsApp Coach</span>
                </a>
                
                <button
                  id="loc-directions-btn"
                  onClick={handleOpenMaps}
                  className="inline-flex items-center space-x-1.5 rounded-xl border border-zinc-800 bg-zinc-950 hover:bg-zinc-900 px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-zinc-300 hover:text-white transition-all"
                >
                  <Navigation className="h-4 w-4 text-zinc-500" />
                  <span>Get Directions</span>
                </button>
              </div>
            </div>

          </div>

          {/* Quick contact mini bar */}
          <div className="rounded-xl bg-zinc-90 w-full p-4 border border-zinc-900 bg-zinc-900/10 flex items-center space-x-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-950 border border-zinc-850">
              <Phone className="h-4 w-4 text-red-500" />
            </div>
            <div>
              <p className="font-sans text-[11px] text-zinc-500 font-medium uppercase">RECEPTION ANSWER DESK</p>
              <p className="font-sans text-sm font-extrabold text-zinc-200 mt-0.5">+91 6238167371</p>
            </div>
          </div>

        </div>

        {/* Right Column: Premium Map Sandbox Mock */}
        <div className="lg:col-span-7 rounded-2xl border border-zinc-850 bg-zinc-950 overflow-hidden min-h-[380px] lg:min-h-0 h-full relative group">
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-transparent to-black/10 flex flex-col justify-end p-6 sm:p-8 text-left pointer-events-none">
            <div className="max-w-md space-y-2 pointer-events-auto">
              <span className="rounded bg-red-600 px-2 py-0.5 font-sans text-[9px] font-bold uppercase text-white shadow-md">
                LIVE ARENA
              </span>
              <h4 className="font-sans text-base font-bold text-white">Interactive Location Marker</h4>
              <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                455A, Nadakkavu, Udinur P.O, Nadakkavu, Kerala 671310. Near Nadakkavu community assembly.
              </p>
              <button
                id="map-box-launch-btn"
                onClick={handleOpenMaps}
                className="mt-3 inline-flex items-center space-x-1.5 rounded-lg bg-white/10 hover:bg-white/20 px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all cursor-pointer"
              >
                <span>Reveal in Google Maps</span>
              </button>
            </div>
          </div>

          {/* High-quality vector-like dark design mockup map */}
          <div className="absolute inset-0 bg-zinc-900 overflow-hidden flex items-center justify-center pointer-events-none">
            <div className="w-full h-full opacity-35 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
            
            {/* Styled vector canvas lines representing district roads and coastline */}
            <svg className="absolute inset-0 w-full h-full text-zinc-800" stroke="currentColor" fill="none" strokeWidth="2">
              <path d="M-10,120 Q200,200 400,100 T1200,300" strokeWidth="3" strokeDasharray="5,5" />
              <path d="M100,50 Q300,450 600,120 T1000,500" />
              <path d="M350,-50 Q420,300 480,800" stroke="red" strokeWidth="1" strokeDasharray="4,4" className="opacity-60" />
            </svg>

            {/* Glowing pin representation */}
            <div className="absolute left-[45%] top-[40%] text-center z-10 animate-bounce">
              <div className="relative">
                <div className="absolute -inset-2 rounded-full bg-red-500/40 animate-ping" />
                <div className="h-8 w-8 rounded-full bg-red-650 flex items-center justify-center border-2 border-white shadow-xl text-white">
                  <MapPin className="h-4.5 w-4.5 fill-white" />
                </div>
              </div>
            </div>

            {/* Surrounding landmarks */}
            <div className="absolute left-[30%] top-[25%] font-sans text-[10px] uppercase font-bold text-zinc-600">Coastal Hwy</div>
            <div className="absolute left-[58%] top-[55%] font-sans text-[10px] uppercase font-bold text-zinc-650 text-zinc-500">Udinur P.O, Nadakkavu</div>
            <div className="absolute left-[15%] top-[70%] font-sans text-[10px] uppercase font-bold text-zinc-700">Kasaragod District</div>
          </div>
        </div>

      </div>

    </div>
  );
}
