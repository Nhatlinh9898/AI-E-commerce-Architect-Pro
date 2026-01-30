
import React, { useState, useEffect } from 'react';
import { getArchitectureData } from './services/dataService';
import { fetchMarketplaceProducts } from './services/marketplaceService';
import { fetchCreativeProducts } from './services/creativeDataService';
import { fetchEliteAssets } from './services/eliteAssetData';
import { Node, Language, Product, Course, LiveEvent, CreativeProduct, HighValueAsset, UserProfile } from './types';
import ArchitectureNode from './components/ArchitectureNode';
import ArchitectureEdges from './components/ArchitectureEdges';
import { HOME_THEMES } from './themeConfigs';
import CheckoutModal from './components/CheckoutModal';
import { ExperienceHub } from './components/ExperienceHub';
import { CreativePreviewModal } from './components/CreativePreviewModal';
import { AssetAuctionCard } from './components/AssetAuctionCard';
import { AuctionSentinelPanel } from './components/AuctionSentinelPanel';
import { 
  X, Layers, ShoppingBag, Star, Store, Database, Vote, 
  Handshake, Users, ShieldCheck, Zap, Wallet, BarChart3, 
  ArrowRight, Palette, Globe, CheckCircle2, Package, Sparkles, 
  ChevronRight, Info, History, BookOpen, Search, Filter, ShoppingCart, Video,
  Cpu, Music, PenTool, Box, Gavel, Award, ShieldAlert
} from 'lucide-react';

const MOCK_USER: UserProfile = {
  id: 'usr_premium_01',
  kycStatus: 'verified',
  reputation: {
    score: 820,
    history: ['Order Paid: #123', 'No Disputes'],
    lastTransactionDate: '2024-04-20',
    violationsCount: 0
  },
  balance: 1500000,
  depositHold: 50000
};

const MOCK_EVENTS: LiveEvent[] = [
  {
    id: 'ev-1',
    title: 'Paris Summer Luxury Gala',
    thumbnail: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=800',
    viewerCount: 12400,
    startTime: 'LIVE NOW',
    type: 'Luxury Gala'
  },
  {
    id: 'ev-2',
    title: 'Modern Art Auction 2024',
    thumbnail: 'https://images.unsplash.com/photo-1544967082-d9d25d867d66?q=80&w=800',
    viewerCount: 0,
    startTime: 'Tomorrow 10:00 AM',
    type: 'Auction'
  },
  {
    id: 'ev-3',
    title: 'Sustainable Fashion Summit',
    thumbnail: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800',
    viewerCount: 0,
    startTime: 'Fri 14:00 PM',
    type: 'Workshop'
  }
];

const MOCK_COURSES: Course[] = [
  {
    id: 'c-1',
    title: 'High-End Art Curation 101',
    thumbnail: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?q=80&w=800',
    lessons: 12,
    enrolled: 4500,
    duration: '4.5h',
    instructor: 'Julian Moretti'
  },
  {
    id: 'c-2',
    title: 'Digital Asset Valuation',
    thumbnail: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=800',
    lessons: 8,
    enrolled: 12000,
    duration: '3h',
    instructor: 'Dr. Sarah Chen'
  },
  {
    id: 'c-3',
    title: 'Advanced Luxury Marketing',
    thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800',
    lessons: 20,
    enrolled: 8900,
    duration: '6.5h',
    instructor: 'Marcus Aurelius'
  }
];

const App: React.FC = () => {
  const [data] = useState(() => getArchitectureData());
  const [products, setProducts] = useState<Product[]>([]);
  const [creativeProducts, setCreativeProducts] = useState<CreativeProduct[]>([]);
  const [eliteAssets, setEliteAssets] = useState<HighValueAsset[]>([]);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [viewMode, setViewMode] = useState<'diagram' | 'market' | 'data_hub' | 'experience' | 'creative_hub' | 'elite_assets' | 'auction_sentinel'>('elite_assets');
  const [activeThemeKey, setActiveThemeKey] = useState<keyof typeof HOME_THEMES>('creative_studio');
  const [lang, setLang] = useState<Language>('vi');
  const [activeCheckout, setActiveCheckout] = useState<Product | null>(null);
  const [activePreview, setActivePreview] = useState<CreativeProduct | null>(null);
  const [selectedAuctionAsset, setSelectedAuctionAsset] = useState<HighValueAsset | null>(null);
  const [loading, setLoading] = useState(true);

  const theme = HOME_THEMES[activeThemeKey];

  useEffect(() => {
    const loadAllData = async () => {
      setLoading(true);
      const [mProducts, cProducts, eAssets] = await Promise.all([
        fetchMarketplaceProducts('tech'),
        fetchCreativeProducts(),
        fetchEliteAssets()
      ]);
      setProducts(mProducts);
      setCreativeProducts(cProducts);
      setEliteAssets(eAssets);
      setLoading(false);
    };
    loadAllData();
  }, []);

  return (
    <div className={`flex h-screen overflow-hidden transition-all duration-700 ${theme.wrapper}`}>
      {/* Sidebar */}
      <div className={`w-80 border-r flex flex-col p-6 z-30 shadow-2xl transition-all duration-700 
        ${activeThemeKey === 'creative_studio' || activeThemeKey === 'music_lounge' ? 'bg-black border-white/5' : 
          activeThemeKey === 'tech' ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-100'}`}>
        
        <div className="flex items-center gap-3 mb-10">
          <div className={`p-2.5 rounded-xl transition-all ${theme.accent.includes('#ff4d00') ? 'bg-[#ff4d00]' : 'bg-indigo-600'} shadow-xl`}>
            <Zap size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black leading-tight uppercase">AUCTION OS</h1>
            <p className="text-[10px] opacity-60 font-bold tracking-[0.2em] uppercase">Sentinel Engine</p>
          </div>
        </div>

        <nav className="space-y-1 mb-8">
          {[
            { id: 'elite_assets', label: lang === 'vi' ? 'Đấu giá Elite' : 'Elite Auction', icon: <Gavel size={18} /> },
            { id: 'creative_hub', label: lang === 'vi' ? 'Sáng tạo Số' : 'Creative Hub', icon: <PenTool size={18} /> },
            { id: 'experience', label: lang === 'vi' ? 'Trải nghiệm' : 'Experiences', icon: <Video size={18} /> },
            { id: 'diagram', label: lang === 'vi' ? 'Kiến trúc' : 'Architecture', icon: <Layers size={18} /> },
          ].map(nav => (
            <button 
              key={nav.id}
              onClick={() => setViewMode(nav.id as any)} 
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-black transition-all
                ${viewMode === nav.id ? 
                  (activeThemeKey === 'creative_studio' ? 'bg-[#ff4d00] text-black shadow-lg' : activeThemeKey === 'tech' ? 'bg-indigo-600 text-white' : 'bg-white text-black') 
                  : 'opacity-40 hover:opacity-100'}`}
            >
              {nav.icon} {nav.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-6 pt-6 border-t border-white/5">
           <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex items-center justify-between mb-2">
                 <span className="text-[9px] font-black opacity-40 uppercase">User Trust</span>
                 <ShieldAlert size={14} className="text-amber-500" />
              </div>
              <p className="text-xl font-black">{MOCK_USER.reputation.score}</p>
              <p className="text-[9px] font-bold text-emerald-500 uppercase">Top 2% Collectors</p>
           </div>
           <div className="grid grid-cols-2 gap-2">
             <button onClick={() => setLang('vi')} className={`py-1.5 text-[10px] font-black rounded-lg transition-all ${lang === 'vi' ? 'bg-white text-slate-900' : 'text-slate-400'}`}>VI</button>
             <button onClick={() => setLang('en')} className={`py-1.5 text-[10px] font-black rounded-lg transition-all ${lang === 'en' ? 'bg-white text-slate-900' : 'text-slate-400'}`}>EN</button>
           </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-20 flex items-center justify-between px-10 z-20 border-b border-white/5 backdrop-blur-md">
          <div className="flex-1 max-w-xl">
             <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30" />
                <input 
                  type="text" 
                  placeholder={lang === 'vi' ? 'Tìm tài sản đấu giá...' : 'Search auction assets...'}
                  className="w-full pl-12 pr-4 py-2.5 bg-white/5 rounded-xl border border-white/10 text-sm focus:outline-none focus:border-white/30 transition-all"
                />
             </div>
          </div>
          <div className="flex items-center gap-6 ml-10">
             <div className="flex items-center gap-3">
                <Wallet className="opacity-40" size={20} />
                <span className="font-black text-sm">${MOCK_USER.balance.toLocaleString()}</span>
             </div>
             <button className="p-3 bg-white text-black rounded-full shadow-xl">
                <ShoppingCart size={20} />
             </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto custom-scrollbar relative p-8">
          {viewMode === 'elite_assets' && (
            <div className="min-h-full space-y-12">
               <div className="flex items-end justify-between">
                  <div>
                    <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-4">Elite Auction <span className="text-amber-500">Sentinel</span></h2>
                    <p className="text-white/40 max-w-xl italic">Xác thực bởi Blockchain. Bảo vệ bởi AI Sentinel. Trải nghiệm đấu giá đẳng cấp thế giới.</p>
                  </div>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                  {eliteAssets.map(asset => (
                    <div key={asset.id} onClick={() => { setSelectedAuctionAsset(asset); setViewMode('auction_sentinel'); }} className="cursor-pointer">
                       <AssetAuctionCard asset={asset} theme={theme} lang={lang} />
                    </div>
                  ))}
               </div>
            </div>
          )}

          {viewMode === 'auction_sentinel' && selectedAuctionAsset && (
            <div className="h-full animate-in fade-in zoom-in-95 duration-500">
               <button 
                onClick={() => setViewMode('elite_assets')}
                className="mb-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 transition-all"
               >
                  <ArrowRight size={14} className="rotate-180" /> Back to Exhibits
               </button>
               <AuctionSentinelPanel 
                asset={selectedAuctionAsset} 
                user={MOCK_USER} 
                theme={theme} 
                lang={lang} 
               />
            </div>
          )}

          {viewMode === 'experience' && (
            <ExperienceHub courses={MOCK_COURSES} events={MOCK_EVENTS} featuredProducts={products} theme={theme} lang={lang} />
          )}

          {viewMode === 'diagram' && (
            <div className="h-full w-full relative bg-black rounded-[3rem] border border-white/5">
              <svg viewBox="0 0 1100 850" className="w-full h-full p-12">
                 <ArchitectureEdges edges={data.edges} nodes={data.nodes} />
                 {data.nodes.map(node => (
                   <ArchitectureNode key={node.id} node={node} isSelected={selectedNode?.id === node.id} onSelect={setSelectedNode} />
                 ))}
              </svg>
            </div>
          )}
        </main>
      </div>

      {activePreview && (
        <CreativePreviewModal product={activePreview} theme={theme} lang={lang} onClose={() => setActivePreview(null)} />
      )}
    </div>
  );
};

export default App;
