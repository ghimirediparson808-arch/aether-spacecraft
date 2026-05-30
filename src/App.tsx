import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Menu, X, Rocket, Shield, Cpu, Compass } from "lucide-react";

// Interface for different spacecraft models
interface SpacecraftModel {
  id: string;
  name: string;
  taglinePrefix: string;
  taglineItalic: string;
  description: string;
  readMoreUrl: string;
  bottomText: string;
  launchYear: string;
  specs: {
    label: string;
    value: string;
  }[];
}

const SPACECRAFT_DATA: SpacecraftModel[] = [
  {
    id: "aether",
    name: "Aether-I",
    taglinePrefix: "Voyage into the",
    taglineItalic: "next frontier",
    description: "Our work begins where raw physics meets human vision. We engineer low-orbit propulsion and spacecraft architectures that redefine commercial launches, pushing deep space transport into the next century.",
    readMoreUrl: "#aether",
    bottomText: "Engineering beyond gravity. Human exploration meets autonomous orbital physics. Synthesizing cutting-edge rocket propulsion systems to form the structural foundation of private space travel.",
    launchYear: "Launch Ready — Q4 2026",
    specs: [
      { label: "Dry Mass", value: "28,500 kg" },
      { label: "LEO Payload", value: "22,800 kg" },
      { label: "Raptor-X Thrust", value: "15.6 MN" },
      { label: "Reusability Index", value: "100% Core" }
    ]
  },
  {
    id: "helios",
    name: "Helios Heavy",
    taglinePrefix: "Embark on a",
    taglineItalic: "stellar voyage",
    description: "Designed for interplanetary long-duration deep-space transits. Helios Heavy carries heavy-duty payloads past the lunar gateway, establishing key critical logistics networks for the outer planets.",
    readMoreUrl: "#helios",
    bottomText: "Advanced ion propulsion systems designed for extended duration missions. Full shielding protection against cosmic radiation with double-redundant modular life support pods.",
    launchYear: "In Development — Mid 2028",
    specs: [
      { label: "Dry Mass", value: "115,000 kg" },
      { label: "Deep Space Payload", value: "65,000 kg" },
      { label: "Ion Engine Thrust", value: "34.2 MN" },
      { label: "Reusability Index", value: "92% Core" }
    ]
  },
  {
    id: "chronos",
    name: "Chronos",
    taglinePrefix: "Commanding the",
    taglineItalic: "deepest orbits",
    description: "A permanent orbital logistics platform and interstellar cargo vehicle. Chronos features autonomous aerocapture mechanics, integrated micro-meteoroid armor, and high-frequency communication arrays.",
    readMoreUrl: "#chronos",
    bottomText: "Autonomous deep space navigation using real-time pulsar triangulation. Integrated robotic cargo bays which enable automatic satellite deployment and debris retrieval workflows.",
    launchYear: "Prototypes Active — 2029",
    specs: [
      { label: "Dry Mass", value: "88,200 kg" },
      { label: "GTO Payload", value: "45,000 kg" },
      { label: "Plasma Cluster", value: "22.0 MN" },
      { label: "Reusability Index", value: "98% Core" }
    ]
  }
];

export default function App() {
  const [activeModelIndex, setActiveModelIndex] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");

  const currentModel = SPACECRAFT_DATA[activeModelIndex];

  // Auto rotate models every 12 seconds for a premium, alive presentation, but pause if user interacts
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setActiveModelIndex((prev) => (prev + 1) % SPACECRAFT_DATA.length);
    }, 12000);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  return (
    <div className="relative min-h-screen bg-[#020617] bg-gradient-to-b from-[#030712] via-[#020617] to-black text-white font-sans antialiased overflow-x-hidden selection:bg-blue-600 selection:text-white flex flex-col justify-between border border-blue-950/40">
      
      {/* Background loop video with natural fit alignment */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-black">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-85 filter blur-[1px] brightness-[0.80] contrast-[1.1]"
          style={{ objectPosition: "center" }}
        >
          <source 
            src="https://res.cloudinary.com/dhrahcjjk/video/upload/q_auto/f_auto/v1780062999/kling_20260529_%E4%BD%9C%E5%93%81_create_a_f_5547_0_zbrek0.mp4" 
            type="video/mp4" 
          />
        </video>
        {/* Subtle dark film and side vignette to make the text beautifully legible */}
        <div className="absolute inset-0 bg-[#020617]/30" />
        <div className="absolute inset-x-0 inset-y-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent hidden md:block" />
        <div className="absolute inset-x-0 inset-y-0 bg-gradient-to-b from-black/50 via-transparent to-transparent md:hidden block" />
      </div>

      {/* Ambient Deep Navy Atmosphere Glows */}
      <div className="absolute top-[10%] left-[5%] w-[35rem] h-[35rem] rounded-full bg-blue-950/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[30rem] h-[30rem] rounded-full bg-indigo-950/15 blur-[100px] pointer-events-none" />

      {/* HEADER SECTION (Liquid Crystal Floating Navbar) */}
      <div className="w-full px-6 md:px-12 pt-6 relative z-50 flex items-center justify-between h-16">
        {/* Logo area - Separated to the left */}
        <div 
          className="flex items-center cursor-pointer group"
          onClick={() => {
            setActiveModelIndex(0);
            setIsAutoPlay(true);
            setActiveTab("Home");
          }}
          id="logo-container"
        >
          {/* Custom vector sophisticated minimal spacecraft logo with square borders to match Sophisticated Dark style */}
          <div className="mr-2.5 w-7 h-7 border border-white/60 flex items-center justify-center transition-all duration-300 group-hover:border-white">
            <div className="w-2 h-2 bg-white rounded-none transform transition-transform duration-700 group-hover:rotate-45" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold tracking-[0.25em] text-white">AETHER</span>
            <span className="text-[7.5px] font-mono tracking-[0.3em] text-zinc-500 mt-0.5">SPACE LABS</span>
          </div>
        </div>

        {/* Centered Floating Navbar */}
        <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 hidden md:block">
          <header className="bg-transparent border-none py-1.5 flex items-center shadow-none">
            {/* Navigation Links - Centered inside liquid navbar */}
            <nav className="flex items-center space-x-1 lg:space-x-2">
              {["Home", "Vehicles", "Missions", "Propulsion", "Innovations", "Company"].map((item) => {
                const isCurrent = activeTab === item;
                return (
                  <button
                    key={item}
                    id={`nav-${item.toLowerCase()}`}
                    onClick={() => {
                      setActiveTab(item);
                      if (item === "Home") {
                        setIsAutoPlay(true);
                      } else {
                        setIsAutoPlay(false);
                      }
                    }}
                    className={`relative px-3 lg:px-4 py-1.5 rounded-full text-[10px] font-semibold tracking-[0.16em] uppercase transition-all duration-300 outline-none hover:text-white ${
                      isCurrent 
                        ? "bg-white/10 text-white backdrop-blur-md border border-white/10" 
                        : "text-zinc-400 hover:bg-white/5"
                    }`}
                  >
                    <span>{item}</span>
                  </button>
                );
              })}
            </nav>
          </header>
        </div>

        {/* Right Action Elements */}
        <div className="flex items-center space-x-4">
          {/* Mobile menu trigger */}
          <button
            id="btn-mobile-menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 text-zinc-400 hover:text-white transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* MOBILE HEADER MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="w-full px-6 relative z-40 md:hidden">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-slate-950/95 border border-blue-950 rounded-3xl px-6 py-6 mt-2 flex flex-col space-y-4 backdrop-blur-xl"
            >
              {["Home", "Vehicles", "Missions", "Propulsion", "Innovations", "Company"].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setActiveTab(item);
                    if (item === "Home") {
                      setIsAutoPlay(true);
                    } else {
                      setIsAutoPlay(false);
                    }
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left text-xs tracking-widest font-mono uppercase transition-colors ${
                    activeTab === item ? "text-white font-bold" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ))}
              <button className="w-full py-2.5 bg-[#2563eb] hover:bg-blue-600 text-white text-[10px] uppercase tracking-widest font-bold rounded-full">
                Reserve Launch
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MAIN HERO OVERLAY SECTION */}
      <main className="relative z-10 flex-grow px-6 md:px-12 py-10 md:py-16 lg:py-24 flex items-center">
        
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 items-center relative">
          
          {activeTab === "Home" && (
            <>
              {/* LEFT COLUMN - TEXT OVERLAYS & CTA MAIN BUTTON */}
              <div 
                className="md:col-span-7 flex flex-col justify-center space-y-8 md:space-y-10 pt-10" 
                id="hero-text-overlay-column"
              >
                
                {/* Huge typographic statement matching exactly the references styling */}
                <div className="space-y-3">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentModel.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <h1 
                        className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.05] flex flex-col uppercase font-space"
                        style={{ textShadow: "0 2px 10px rgba(0,0,0,0.7)" }}
                      >
                        <span className="tracking-wide">{currentModel.taglinePrefix}</span>
                        <span className="font-playfair italic font-normal text-zinc-300 capitalize tracking-normal pt-1.5">
                          {currentModel.taglineItalic}
                        </span>
                      </h1>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Description matching exact placement */}
                <div className="max-w-xl">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={currentModel.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: 0.2, duration: 0.7 }}
                      className="text-zinc-200 text-sm md:text-base leading-relaxed font-light font-dm"
                      style={{ textShadow: "0 1px 6px rgba(0,0,0,0.8)" }}
                    >
                      {currentModel.description}
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* Integrated Liquid Crystal Oval Element for Action & Specs */}
                <div className="pt-4 flex">
                  <div className="inline-flex items-center p-1.5 bg-slate-950/60 backdrop-blur-xl border border-blue-900/35 rounded-full shadow-[0_12px_32px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.02)]">
                    <button 
                      id="btn-primary-cta"
                      onClick={() => {
                        setActiveTab("Missions");
                        setIsAutoPlay(false);
                      }}
                      className="group relative bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-8 py-3.5 text-[9px] uppercase tracking-widest flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-300 cursor-pointer shadow-[0_4px_14px_rgba(37,99,235,0.25)] hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <span>Configure Mission</span>
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300">
                        <path d="M1 11L11 1M11 1H1M11 1V11" stroke="white" strokeWidth="2.5"/>
                      </svg>
                    </button>

                    <button 
                      id="btn-specs-cta"
                      onClick={() => {
                        setActiveTab("Vehicles");
                        setIsAutoPlay(false);
                      }}
                      className="px-6 py-3.5 bg-transparent text-zinc-300 hover:text-blue-400 text-[9px] uppercase tracking-widest rounded-full font-bold transition-all duration-300 cursor-pointer hover:bg-blue-900/10"
                    >
                      Technical Specs
                    </button>
                  </div>
                </div>

              </div>

              {/* RIGHT COLUMN - COMPLETELY BLANK */}
              <div className="md:col-span-5 hidden md:block" id="hero-right-overlay-column" />
            </>
          )}

          {activeTab === "Vehicles" && (
            <>
              {/* LEFT COLUMN - TEXT OVERLAYS */}
              <div className="md:col-span-7 flex flex-col justify-center space-y-6 pt-6" id="vehicles-text-column">
                <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-[#2563eb]">COMMANDING VESSELS DIRECTORY</span>
                
                <h2 className="text-2xl sm:text-3xl font-bold uppercase font-space text-white tracking-wide">
                  {currentModel.name}
                </h2>
                
                <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-dm max-w-xl">
                  {currentModel.bottomText}
                </p>

                {/* Technical detailed description list */}
                <div className="grid grid-cols-2 gap-4 py-4 max-w-lg">
                  {currentModel.specs.map((spec, i) => (
                    <div key={i} className="bg-[#020617]/85 border border-white/15 p-5 rounded-xl backdrop-blur-md shadow-lg shadow-black/40">
                      <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">{spec.label}</p>
                      <p className="text-base font-semibold text-white mt-1">{spec.value}</p>
                    </div>
                  ))}
                </div>

                <div className="flex">
                  <button className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-8 py-3 text-[9px] uppercase tracking-widest rounded-full font-bold transition-all duration-300 cursor-pointer">
                    Initialize Configuration
                  </button>
                </div>
              </div>

              {/* RIGHT COLUMN - SELECT COMMANDING VEHICLE AND SPECIAL DIAGNOSTIC TELEMETRY */}
              <div className="md:col-span-5 flex flex-col justify-center space-y-6" id="vehicles-switcher-column">
                <div className="bg-[#020617]/85 border border-white/15 p-6 md:p-8 rounded-3xl space-y-6 backdrop-blur-md shadow-xl shadow-black/45">
                  <div className="flex items-center space-x-2 pb-4 border-b border-white/10">
                    <Rocket className="w-4 h-4 text-zinc-500 animate-[pulse_2s_infinite]" />
                    <span className="text-[10px] font-mono tracking-widest uppercase text-white">ORBITAL MATRIX SELECTION</span>
                  </div>

                  <div className="flex flex-col space-y-3">
                    <span className="font-mono text-[9px] text-zinc-400 tracking-[0.2em] uppercase">SELECT COMMANDING VEHICLE</span>
                    <div className="flex bg-[#030712]/90 p-1 border border-white/10 rounded-full">
                      {SPACECRAFT_DATA.map((model, idx) => (
                        <button
                          key={model.id}
                          onClick={() => {
                            setActiveModelIndex(idx);
                          }}
                          className={`flex-1 py-2 text-[9px] font-mono tracking-widest uppercase rounded-full transition-all duration-300 cursor-pointer text-center ${
                            activeModelIndex === idx 
                              ? "bg-[#2563eb] text-white font-bold shadow-md shadow-blue-900/30" 
                              : "text-zinc-500 hover:text-white hover:bg-white/5"
                          }`}
                        >
                          {model.name.split(" ")[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="space-y-1">
                      <span className="block font-mono text-[9px] tracking-wider text-zinc-500 uppercase">AVAILABILITY Manifest</span>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                        <span className="text-xs font-mono text-zinc-300">{currentModel.launchYear}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <span className="block font-mono text-[9px] tracking-wider text-zinc-500 uppercase">SYS STABILITY STATUS</span>
                      <span className="block text-xs font-mono text-emerald-400 uppercase tracking-widest">ORBITAL MATRIX OPTIMIZED [100% SECURE]</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === "Missions" && (
            <>
              <div className="md:col-span-7 flex flex-col justify-center space-y-6 pt-6">
                <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-[#2563eb]">Trajectory Logs & Flight manifest</span>
                <h2 className="text-2xl sm:text-3xl font-bold uppercase font-space text-white tracking-wide">
                  Active Orbital Missions
                </h2>
                <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-dm max-w-xl">
                  Delivering high-capacity telemetry, vital private satellites, and primary space station logistics past LEO into active deep-space corridors.
                </p>

                <div className="space-y-3 max-w-lg pt-2">
                  {[
                    { id: "MSSN-08", name: "Aether Lunar Resupply", status: "In Flight", orbit: "Lunar Gateway Transit" },
                    { id: "MSSN-09", name: "Helios Deep Horizon", status: "Telemetry Lock", orbit: "Interplanetary Mars corridor" },
                    { id: "MSSN-10", name: "Chronos Clean Sweep", status: "Pre-Ignition", orbit: "LEO Debris Recovery" },
                  ].map((m) => (
                    <div key={m.id} className="bg-[#020617]/85 border border-white/15 p-5 rounded-2xl flex justify-between items-center backdrop-blur-md shadow-lg shadow-black/40">
                      <div>
                        <span className="font-mono text-[8px] text-zinc-500 uppercase block">{m.id}</span>
                        <span className="text-xs font-dm font-semibold text-white">{m.name}</span>
                        <span className="font-mono text-[9px] text-zinc-500 block mt-1">{m.orbit}</span>
                      </div>
                      <span className="bg-blue-950/80 text-blue-400 border border-blue-900/40 px-3 py-1 text-[8px] font-mono tracking-widest uppercase rounded-full">
                        {m.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="md:col-span-5 hidden md:block">
                <div className="bg-[#020617]/85 border border-white/15 p-6 rounded-2xl backdrop-blur-md shadow-xl shadow-black/45">
                  <span className="font-mono text-[9px] text-zinc-500 tracking-[0.2em] uppercase block mb-4">Missions Telemetry</span>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center border-b border-blue-950/50 pb-2 text-xs">
                      <span className="text-zinc-500 font-mono">Active Links</span>
                      <span className="text-white font-mono">24/24 Online</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-blue-950/50 pb-2 text-xs">
                      <span className="text-zinc-500 font-mono">Precision</span>
                      <span className="text-white font-mono">0.02 Deviation</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-500 font-mono">Secure Nodes</span>
                      <span className="text-white font-mono">Global Linkup</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === "Propulsion" && (
            <>
              <div className="md:col-span-12 flex flex-col justify-center space-y-6 pt-6">
                <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-[#2563eb]">Powering Private Aerospace</span>
                <h2 className="text-2xl sm:text-3xl font-bold uppercase font-space text-white tracking-wide">
                  Integrated Propulsion Engines
                </h2>
                <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-dm max-w-2xl">
                  Pushing boundaries of deep space chemical and advanced ion-cluster propulsion. Our proprietary designs feature double-redundant fuel injection modules built for zero-vibration, high-g transitions.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl pt-4">
                  <div className="bg-[#020617]/85 border border-white/15 p-6 rounded-2xl relative overflow-hidden group backdrop-blur-md shadow-lg shadow-black/45">
                    <span className="absolute top-4 right-4 text-[9px] font-mono text-[#2563eb]">HEAVY CHEMICAL</span>
                    <h3 className="text-sm font-bold uppercase font-space text-white mb-2">Raptor-X Engine</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed font-dm mb-4">
                      Utilizes liquid-methane and oxygen in a full-flow staged combustion system to deliver maximum atmospheric escape speed.
                    </p>
                    <div className="grid grid-cols-2 gap-2 font-mono text-[10px] text-zinc-500">
                      <div>THRUST: <span className="text-white">15.6 MN</span></div>
                      <div>SPEC. IMPULSE: <span className="text-white">380s</span></div>
                    </div>
                  </div>

                  <div className="bg-[#020617]/85 border border-white/15 p-6 rounded-2xl relative overflow-hidden group backdrop-blur-md shadow-lg shadow-black/45">
                    <span className="absolute top-4 right-4 text-[9px] font-mono text-[#2563eb]">ION THRUST</span>
                    <h3 className="text-sm font-bold uppercase font-space text-white mb-2">Plasma Cluster V2</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed font-dm mb-4">
                      Next-generation electric propulsion utilizing magnetic nozzles to deliver unprecedented high-density thrust for planetary shifts.
                    </p>
                    <div className="grid grid-cols-2 gap-2 font-mono text-[10px] text-zinc-500">
                      <div>THRUST: <span className="text-white">34.2 MN Equivalent</span></div>
                      <div>EFFICIENCY: <span className="text-white">99.8%</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === "Innovations" && (
            <>
              <div className="md:col-span-7 flex flex-col justify-center space-y-6 pt-6">
                <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-[#2563eb]">Autonomous Engineering Research</span>
                <h2 className="text-2xl sm:text-3xl font-bold uppercase font-space text-white tracking-wide">
                  Strategic Systems Patents
                </h2>
                <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-dm max-w-xl">
                  Developing state-of-the-art materials, navigation, and re-entry protocols to guarantee safety, affordability, and high cadence.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#2563eb] text-xs font-mono font-bold bg-[#020617]/85 backdrop-blur-md">01</div>
                    <div>
                      <h4 className="text-xs font-bold uppercase font-space text-white">Autonomous Aerocapture Control</h4>
                      <p className="text-xs text-zinc-400 font-dm">Calculates atmospheric trajectory changes in real-time using satellite networks.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#2563eb] text-xs font-mono font-bold bg-[#020617]/85 backdrop-blur-md">02</div>
                    <div>
                      <h4 className="text-xs font-bold uppercase font-space text-white">Modular Multi-layer Shielding</h4>
                      <p className="text-xs text-zinc-400 font-dm">Combines high density carbon composites to defend payloads from solar events.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:col-span-12 hidden">
                {/* empty spacer */}
              </div>
            </>
          )}

          {activeTab === "Company" && (
            <>
              <div className="md:col-span-8 flex flex-col justify-center space-y-6 pt-6">
                <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-[#2563eb]">Humanity's Path to the Stars</span>
                <h2 className="text-2xl sm:text-3xl font-bold uppercase font-space text-white tracking-wide">
                  Aether Space Labs
                </h2>
                <p className="text-zinc-300 text-xs md:text-sm leading-relaxed font-dm max-w-2xl">
                  Founded with an uncompromising belief that private enterprise holds the key to making humanity deep-space ready. We construct, license, and launch space transport systems configured for extreme orbital environments.
                </p>
                <div className="border border-white/15 bg-[#020617]/85 p-6 rounded-2xl max-w-xl backdrop-blur-md shadow-lg shadow-black/40">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#2563eb] block mb-2">Our Foundation Principle</span>
                  <p className="text-xs italic text-zinc-300 font-serif font-light leading-relaxed">
                    "Reliability is reached not by adding redundant components, but by simplifying the thermodynamic and physical pathways of spacecraft launch."
                  </p>
                </div>
              </div>
            </>
          )}

        </div>
      </main>

      {/* FOOTER LAYOUT INTEGRATING MULTI-COLUMN STATS BAR */}
      {activeTab !== "Home" && (
        <div className="relative z-10 flex flex-col" id="sophisticated-footer-wrapper">
          
          {/* Horizontal HUD tracking above stats columns */}
          <div className="px-6 md:px-12 py-4 border-t border-blue-950/50 bg-[#020617]/50 backdrop-blur-sm grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-8">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentModel.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-[10px] font-mono leading-relaxed text-zinc-500 uppercase tracking-widest"
                >
                  {currentModel.bottomText}
                </motion.p>
              </AnimatePresence>
            </div>
            <div className="md:col-span-4 flex flex-col justify-end space-y-1">
              <div className="flex items-center justify-between text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
                <span>Orbital Trajectory Track</span>
                <span className="text-[#2563eb]">100% Core</span>
              </div>
              {/* Visual HUD progress line */}
              <div className="relative h-[2px] w-full bg-blue-950/40 overflow-hidden">
                <motion.div 
                  className="absolute left-0 top-0 bottom-0 bg-[#2563eb]"
                  initial={{ width: "30%" }}
                  animate={{ 
                    width: activeModelIndex === 0 ? "35%" : activeModelIndex === 1 ? "68%" : "100%" 
                  }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
              </div>
            </div>
          </div>

          {/* Footer Stats Bar of Sophisticated Dark */}
          <footer className="grid grid-cols-2 md:grid-cols-4 border-t border-blue-950/45 bg-[#020512]">
            {currentModel.specs.map((spec, index) => (
              <div key={index} className="p-6 md:p-8 border-b md:border-b-0 border-r border-blue-950/45 group hover:bg-blue-950/15 transition-colors duration-300">
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2 transition-colors duration-300 group-hover:text-blue-400">
                  {spec.label}
                </p>
                <p className="text-xl md:text-2xl font-light text-white tracking-wide">
                  {spec.value.split(" ")[0]}{" "}
                  <span className="text-xs text-zinc-600 uppercase font-mono tracking-widest">
                    {spec.value.split(" ").slice(1).join(" ") || "RATING"}
                  </span>
                </p>
              </div>
            ))}
          </footer>

          {/* Legal bar */}
          <div className="px-6 md:px-12 py-4 bg-[#010207] border-t border-blue-950/45 flex flex-col sm:flex-row justify-between items-center text-[9px] font-mono text-zinc-600 gap-2">
            <span>© 2026 AETHER SPACE LABS. ALL ORBITAL TRANSPORTS SECURED.</span>
            <div className="flex space-x-6">
              <a href="#protocols" className="hover:text-white transition-colors">LAUNCH PROTOCOLS</a>
              <a href="#aerospace" className="hover:text-white transition-colors">AEROSPACE COMPLIANCE</a>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
