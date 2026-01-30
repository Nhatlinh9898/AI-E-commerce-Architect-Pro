
import React, { useState, useEffect } from 'react';
import { Gavel, ShieldCheck, Timer, TrendingUp, ExternalLink, Award } from 'lucide-react';
import { HighValueAsset } from '../types';

interface AssetAuctionCardProps {
  asset: HighValueAsset;
  theme: any;
  lang: 'vi' | 'en';
}

export const AssetAuctionCard: React.FC<AssetAuctionCardProps> = ({ asset, theme, lang }) => {
  const [timeLeft, setTimeLeft] = useState('23:59:59');
  const [isBidding, setIsBidding] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      // Giả lập bộ đếm ngược
      const now = new Date();
      const end = new Date(asset.auctionData?.endTime || '');
      const diff = end.getTime() - now.getTime();
      if (diff <= 0) {
        setTimeLeft('CLOSED');
      } else {
        const h = Math.floor(diff / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        setTimeLeft(`${h}:${m}:${s}`);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [asset]);

  return (
    <div className={`group relative flex flex-col h-full transition-all duration-700 ${theme.card} overflow-hidden`}>
      {/* Visual Stage */}
      <div className="aspect-[4/5] relative overflow-hidden bg-black">
        <img 
          src={asset.image} 
          className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110 opacity-90 group-hover:opacity-100" 
          alt={asset.name}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
        
        {/* Verification Badge */}
        <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1.5 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full">
          <ShieldCheck size={14} className="text-emerald-400" />
          <span className="text-[10px] font-black text-white tracking-widest uppercase">Certified Original</span>
        </div>

        {/* Category Tag */}
        <div className="absolute top-6 right-6">
          <span className="px-3 py-1 bg-white text-black text-[9px] font-black uppercase tracking-widest">
            {asset.assetCategory.replace('_', ' ')}
          </span>
        </div>

        {/* Auction Timer Overlay */}
        {asset.isAuction && (
          <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/10 backdrop-blur-2xl border border-white/10 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-rose-500 rounded-full flex items-center justify-center animate-pulse">
                <Timer size={20} className="text-white" />
              </div>
              <div>
                <p className="text-[9px] font-black text-white/50 uppercase tracking-widest">Ends In</p>
                <p className="text-sm font-black text-white">{timeLeft}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[9px] font-black text-white/50 uppercase tracking-widest">Current Bid</p>
              <p className="text-lg font-black text-rose-500">${asset.auctionData?.currentBid.toLocaleString()}</p>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-8 flex-1 flex flex-col">
        <div className="flex items-center gap-2 mb-4 opacity-40">
          <Award size={14} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Elite Provenance</span>
        </div>
        
        <h3 className="text-2xl font-black mb-4 leading-tight tracking-tight uppercase italic">{asset.name}</h3>
        
        <p className="text-sm opacity-60 line-clamp-2 mb-8 font-medium italic">
          "{asset.content[lang].story}"
        </p>

        <div className="mt-auto space-y-6">
          <div className="flex items-center justify-between py-4 border-y border-white/5">
            <div>
              <p className="text-[10px] font-black opacity-30 uppercase">Reserve Price</p>
              <p className="text-xl font-black">${asset.price.toLocaleString()}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black opacity-30 uppercase">AI Appraisal</p>
              <p className="text-sm font-black text-emerald-500">+${(asset.expertValuation - asset.price).toLocaleString()}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button 
              className={`flex-1 py-4 font-black text-xs uppercase tracking-[0.2em] transition-all hover:scale-105
              ${asset.isAuction ? 'bg-rose-600 text-white' : 'bg-white text-black'}`}
            >
              {asset.isAuction ? (
                <span className="flex items-center justify-center gap-2"><Gavel size={16}/> Place Bid</span>
              ) : 'Acquire Now'}
            </button>
            <button className="p-4 bg-white/5 hover:bg-white/10 rounded-none border border-white/10 transition-all">
              <ExternalLink size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
