
export const HOME_THEMES = {
  creative_studio: {
    name: "Creative Studio",
    wrapper: "bg-[#0a0a0a] text-[#f5f5f5] font-sans",
    hero: "py-24 px-12 bg-[#ff4d00] text-black border-b-8 border-black",
    button: "px-8 py-3 bg-black text-[#ff4d00] hover:bg-[#333] transition-all font-black uppercase italic tracking-tighter rounded-none",
    card: "bg-[#1a1a1a] border-2 border-white/5 hover:border-[#ff4d00] transition-all p-0 overflow-hidden rounded-none",
    badge: "bg-[#ff4d00] text-black rounded-none px-2 py-0.5 text-[10px] font-black uppercase",
    accent: "#ff4d00"
  },
  professional: {
    name: "Professional Hub",
    wrapper: "bg-[#f8fafc] text-[#0f172a] font-sans",
    hero: "py-24 px-12 bg-white border-b border-slate-200 shadow-sm",
    button: "px-8 py-2.5 bg-[#2563eb] text-white hover:bg-blue-700 transition-all font-semibold rounded-lg shadow-md",
    card: "bg-white border border-slate-200 rounded-2xl hover:shadow-2xl transition-all p-0 overflow-hidden",
    badge: "bg-blue-100 text-blue-700 rounded-full px-3 py-1 text-[10px] font-bold uppercase",
    accent: "#2563eb"
  },
  music_lounge: {
    name: "Music Lounge",
    wrapper: "bg-[#0f0720] text-[#e0e0ff] font-sans",
    hero: "py-28 px-10 bg-[radial-gradient(ellipse_at_top,_#4c1d95_0%,_#0f0720_70%)]",
    button: "px-10 py-3 bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white font-bold rounded-full hover:shadow-[0_0_20px_rgba(192,38,211,0.5)] transition-all",
    card: "bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] hover:bg-white/10 transition-all",
    badge: "bg-fuchsia-500/20 text-fuchsia-400 border border-fuchsia-500/30 rounded-md px-2 py-0.5 text-[9px] font-bold uppercase",
    accent: "#c026d3"
  },
  gallery_minimal: {
    name: "Minimal Gallery",
    wrapper: "bg-[#ffffff] text-[#1a1a1a] font-serif",
    hero: "py-32 px-10 text-center border-b border-black/5 bg-[#fafafa]",
    button: "px-12 py-4 border border-black text-black hover:bg-black hover:text-white transition-all uppercase tracking-widest text-[11px]",
    card: "bg-transparent border-none rounded-none group",
    badge: "bg-black text-white rounded-none px-3 py-1 text-[9px] font-light",
    accent: "#000000"
  },
  tech: { // Keeping one from original for compatibility
    name: "Cyber Pulse",
    wrapper: "bg-[#0a0a0f] text-[#a0a0c0] font-sans",
    hero: "py-28 px-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] border-b border-indigo-500/20",
    button: "px-8 py-3 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-black rounded-lg hover:shadow-[0_0_25px_rgba(79,70,229,0.5)] transition-all",
    card: "bg-[#12121e]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] transition-all",
    badge: "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded-md px-2 py-0.5 text-[9px] font-bold uppercase",
    accent: "#6366f1"
  }
};
