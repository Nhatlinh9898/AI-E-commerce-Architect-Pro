
import React, { useState } from 'react';
import { X, Play, Pause, BookOpen, Layers, Maximize2, ShieldCheck, Download, ShoppingBag, Music, Box, FileText } from 'lucide-react';
import { CreativeProduct, LicenseType } from '../types';

interface CreativePreviewModalProps {
  product: CreativeProduct;
  onClose: () => void;
  theme: any;
  lang: 'vi' | 'en';
}

export const CreativePreviewModal: React.FC<CreativePreviewModalProps> = ({ product, onClose, theme, lang }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedLicense, setSelectedLicense] = useState<LicenseType>('personal');

  const renderPreview = () => {
    switch (product.category) {
      case 'music':
        return (
          <div className="flex flex-col items-center justify-center h-full space-y-8 p-12 bg-gradient-to-b from-indigo-900/20 to-transparent">
             <div className="w-64 h-64 rounded-full overflow-hidden shadow-2xl animate-[spin_20s_linear_infinite]" style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}>
                <img src={product.image} className="w-full h-full object-cover" />
             </div>
             <div className="w-full space-y-4">
                <div className="h-24 flex items-end justify-center gap-1">
                   {[...Array(40)].map((_, i) => (
                     <div 
                      key={i} 
                      className="w-1 bg-indigo-500/40 rounded-full transition-all duration-300"
                      style={{ 
                        height: isPlaying ? `${20 + Math.random() * 80}%` : '10%',
                        transitionDelay: `${i * 20}ms`
                      }} 
                     />
                   ))}
                </div>
                <div className="flex justify-center gap-6">
                   <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-all">
                      {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
                   </button>
                </div>
             </div>
          </div>
        );
      case 'model3d':
        return (
          <div className="relative h-full flex items-center justify-center bg-slate-900 overflow-hidden">
             <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
             <div className="w-80 h-80 relative group cursor-grab active:cursor-grabbing">
                <img src={product.image} className="w-full h-full object-contain drop-shadow-[0_0_50px_rgba(255,255,255,0.2)] animate-[float_6s_ease-in-out_infinite]" />
                <div className="absolute inset-0 border-2 border-white/10 rounded-full animate-ping opacity-20" />
             </div>
             <div className="absolute bottom-6 right-6 flex gap-2">
                <button className="p-3 bg-white/10 rounded-xl text-white hover:bg-white/20 transition-all"><Maximize2 size={20}/></button>
                <button className="p-3 bg-white/10 rounded-xl text-white hover:bg-white/20 transition-all"><Box size={20}/></button>
             </div>
          </div>
        );
      case 'book':
      case 'architecture':
        return (
          <div className="h-full bg-slate-100 flex items-start justify-center overflow-y-auto p-12 custom-scrollbar">
             <div className="w-full max-w-2xl bg-white shadow-2xl p-16 min-h-[1000px] space-y-8">
                <div className="border-b-4 border-black pb-8">
                   <h1 className="text-4xl font-black">{product.name}</h1>
                   <p className="text-xl opacity-60">By {product.creator}</p>
                </div>
                <div className="space-y-6 text-lg leading-relaxed text-slate-700">
                   <p className="first-letter:text-6xl first-letter:font-black first-letter:mr-3 first-letter:float-left">{product.content[lang].story}</p>
                   <div className="h-64 bg-slate-50 flex items-center justify-center border-2 border-dashed border-slate-200 text-slate-300 font-black italic">
                      [ SAMPLE CONTENT - PURCHASE TO UNLOCK FULL FILE ]
                   </div>
                </div>
             </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-10 overflow-hidden">
      <div className="w-full h-full max-w-7xl bg-[#0a0a0a] rounded-[2.5rem] border border-white/10 overflow-hidden flex flex-col lg:flex-row shadow-2xl">
        
        {/* Left Side: Preview Stage */}
        <div className="flex-1 relative bg-black/40 border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
           <div className="absolute top-8 left-8 z-10 flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white">
                 {product.category === 'music' && <Music size={20}/>}
                 {product.category === 'model3d' && <Box size={20}/>}
                 {product.category === 'book' && <BookOpen size={20}/>}
                 {product.category === 'architecture' && <Layers size={20}/>}
              </div>
              <h3 className="text-white font-black text-xl tracking-tight uppercase">{product.name}</h3>
           </div>
           
           <div className="h-full pt-20">
              {renderPreview()}
           </div>

           <button 
             onClick={onClose}
             className="absolute top-8 right-8 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all z-20">
              <X size={24} />
           </button>
        </div>

        {/* Right Side: Options & Licensing */}
        <div className="w-full lg:w-[450px] p-10 flex flex-col bg-[#0a0a0a] custom-scrollbar overflow-y-auto">
           <div className="mb-10">
              <span className="px-3 py-1 bg-white/5 border border-white/10 text-white text-[10px] font-black rounded-md uppercase tracking-widest mb-4 inline-block">
                Creator Profile
              </span>
              <div className="flex items-center gap-4">
                 <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-fuchsia-600 p-0.5">
                    <img src={`https://i.pravatar.cc/150?u=${product.creator}`} className="w-full h-full object-cover rounded-[14px]" />
                 </div>
                 <div>
                    <h4 className="text-xl font-black text-white">{product.creator}</h4>
                    <p className="text-sm text-white/40">★ 4.9 • 2.4k sales</p>
                 </div>
              </div>
           </div>

           <div className="space-y-8 flex-1">
              <div>
                 <h5 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-4">Choose License</h5>
                 <div className="space-y-3">
                    {product.licenses.map(lic => (
                      <button 
                        key={lic.type}
                        onClick={() => setSelectedLicense(lic.type)}
                        className={`w-full p-5 rounded-2xl border transition-all text-left flex justify-between items-center group
                          ${selectedLicense === lic.type ? 'border-indigo-500 bg-indigo-500/10' : 'border-white/5 bg-white/5 hover:border-white/20'}`}>
                         <div>
                            <p className="text-sm font-black text-white uppercase">{lic.type} License</p>
                            <p className="text-[10px] text-white/40 mt-1">{lic.description[lang]}</p>
                         </div>
                         <div className="text-right">
                            <p className="text-lg font-black text-white">${lic.price}</p>
                         </div>
                      </button>
                    ))}
                 </div>
              </div>

              <div className="p-6 bg-slate-500/5 rounded-2xl border border-white/5">
                 <div className="flex items-center gap-3 mb-4 text-emerald-400">
                    <ShieldCheck size={18} />
                    <span className="text-xs font-black uppercase">Copyright Protection</span>
                 </div>
                 <p className="text-[10px] text-white/40 leading-relaxed">
                    This asset is protected by AI-Watermarking and Digital Signature. Your purchase grants you a non-exclusive right to use the asset under the selected license terms.
                 </p>
              </div>
           </div>

           <div className="mt-10 pt-10 border-t border-white/5 space-y-4">
              <button className="w-full py-5 bg-white text-black font-black rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.02] transition-all">
                 <ShoppingBag size={20} /> PURCHASE DIGITAL ASSET
              </button>
              <button className="w-full py-4 bg-transparent text-white/60 text-xs font-bold hover:text-white transition-colors flex items-center justify-center gap-2">
                 <Download size={16} /> DOWNLOAD SAMPLE
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};
