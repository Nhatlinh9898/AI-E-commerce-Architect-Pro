
import React, { useState, useEffect } from 'react';
import { Gavel, ShieldCheck, AlertTriangle, Wallet, History, Search, Box, ChevronRight, Zap } from 'lucide-react';
import { HighValueAsset, UserProfile, BidEntry } from '../types';
import { analyzeBidFraud } from '../services/auctionSecurityService';

interface AuctionSentinelPanelProps {
  asset: HighValueAsset;
  user: UserProfile;
  theme: any;
  lang: 'vi' | 'en';
}

export const AuctionSentinelPanel: React.FC<AuctionSentinelPanelProps> = ({ asset, user, theme, lang }) => {
  const [bidAmount, setBidAmount] = useState(asset.auctionData.currentBid + asset.auctionData.minIncrement);
  const [localBids, setLocalBids] = useState<BidEntry[]>(asset.auctionData.bids || []);
  const [fraudAlert, setFraudAlert] = useState<{msg: string, risk: number} | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePlaceBid = async () => {
    setIsProcessing(true);
    setFraudAlert(null);
    
    // Giả lập AI check
    const securityCheck = analyzeBidFraud(bidAmount, asset, user, "user_ip_hash_123");
    
    setTimeout(() => {
      if (!securityCheck.isSafe) {
        setFraudAlert({ msg: securityCheck.reason || "Bị từ chối bởi hệ thống an ninh", risk: securityCheck.riskScore });
        setIsProcessing(false);
        return;
      }

      const newEntry: BidEntry = {
        id: Math.random().toString(),
        userId: user.id,
        amount: bidAmount,
        timestamp: new Date().toLocaleTimeString(),
        isFlagged: false,
        ipHash: "user_ip_hash_123"
      };

      setLocalBids([newEntry, ...localBids]);
      setBidAmount(bidAmount + asset.auctionData.minIncrement);
      setIsProcessing(false);
    }, 1200);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full bg-black text-white p-6 rounded-[2.5rem] border border-white/10 overflow-hidden">
      
      {/* LEFT: Asset Showcase */}
      <div className="lg:col-span-7 flex flex-col space-y-6">
        <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/5 bg-slate-900 group">
           <img src={asset.image} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-all duration-[3s]" />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
           
           <div className="absolute top-6 left-6 flex gap-2">
              <div className="px-4 py-1.5 bg-black/60 backdrop-blur-xl border border-emerald-500/30 text-emerald-400 text-[9px] font-black uppercase tracking-widest flex items-center gap-2 rounded-full">
                 <ShieldCheck size={12}/> Verified Asset
              </div>
           </div>

           <div className="absolute bottom-8 left-8 right-8">
              <h2 className="text-4xl font-black italic uppercase tracking-tighter mb-2">{asset.name}</h2>
              <div className="flex items-center gap-6 text-white/40 text-xs font-bold">
                 <span>ID: {asset.id}</span>
                 <span>BLOCKCHAIN: {asset.certificate.blockchain}</span>
                 <span className="text-amber-500">RES: ${asset.price.toLocaleString()}</span>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
           {['Specs', 'Provenance', 'Certificates'].map(tab => (
             <button key={tab} className="py-4 bg-white/5 border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">{tab}</button>
           ))}
        </div>

        <div className="flex-1 p-6 bg-white/5 rounded-3xl border border-white/5 overflow-y-auto custom-scrollbar">
           <h4 className="text-[10px] font-black opacity-30 uppercase tracking-[0.3em] mb-4">Ownership Registry</h4>
           <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-black/40 rounded-xl border border-white/5">
                 <div className="flex items-center gap-4">
                    <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg"><Box size={16}/></div>
                    <div>
                       <p className="text-xs font-black">NFT Token #{asset.certificate.tokenId}</p>
                       <p className="text-[9px] opacity-40">{asset.certificate.contractAddress}</p>
                    </div>
                 </div>
                 <button className="text-emerald-400"><Zap size={16}/></button>
              </div>
           </div>
        </div>
      </div>

      {/* RIGHT: Bidding Console */}
      <div className="lg:col-span-5 flex flex-col space-y-6">
        
        {/* User Status Card */}
        <div className="p-6 bg-gradient-to-br from-slate-900 to-black rounded-3xl border border-white/10">
           <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                 <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center font-black">KYC</div>
                 <div>
                    <p className="text-xs font-black">LEVEL: Platinum Collector</p>
                    <p className="text-[10px] text-emerald-400 font-bold uppercase">Identity Verified</p>
                 </div>
              </div>
              <div className="text-right">
                 <p className="text-[9px] font-black opacity-30 uppercase">Reputation</p>
                 <p className="text-xl font-black text-amber-500">{user.reputation.score}/1000</p>
              </div>
           </div>
           
           <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold">
                 <span className="opacity-40 uppercase">Pre-authorized Balance</span>
                 <span>${user.balance.toLocaleString()}</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                 <div className="h-full bg-indigo-500" style={{ width: '85%' }}></div>
              </div>
           </div>
        </div>

        {/* Bid Box */}
        <div className="flex-1 bg-white/5 rounded-[2rem] border border-white/5 p-8 flex flex-col">
           <div className="text-center mb-8">
              <p className="text-[10px] font-black opacity-30 uppercase tracking-[0.4em] mb-2">Current Bid</p>
              <h3 className="text-6xl font-black tracking-tighter italic text-amber-500">
                ${(localBids[0]?.amount || asset.auctionData.currentBid).toLocaleString()}
              </h3>
           </div>

           {fraudAlert && (
             <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-4">
                <AlertTriangle className="text-rose-500 flex-shrink-0" size={20} />
                <div>
                   <p className="text-[10px] font-black text-rose-500 uppercase">AI Security Alert</p>
                   <p className="text-xs opacity-80">{fraudAlert.msg}</p>
                </div>
             </div>
           )}

           <div className="space-y-4 mb-8">
              <div className="relative">
                 <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black opacity-20">$</span>
                 <input 
                  type="number" 
                  value={bidAmount}
                  onChange={(e) => setBidAmount(Number(e.target.value))}
                  className="w-full bg-black/40 border-2 border-white/5 rounded-2xl p-6 pl-12 text-2xl font-black focus:border-indigo-500 outline-none transition-all"
                 />
              </div>
              <button 
                disabled={isProcessing}
                onClick={handlePlaceBid}
                className={`w-full py-6 rounded-2xl font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all
                ${isProcessing ? 'bg-white/10 text-white/40 cursor-wait' : 'bg-white text-black hover:scale-[1.02] shadow-xl shadow-white/5'}`}>
                 {isProcessing ? <Zap size={20} className="animate-spin" /> : <Gavel size={20} />}
                 {lang === 'vi' ? 'Đặt Giá Ngay' : 'Place Bid Now'}
              </button>
           </div>

           <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3">
              <h5 className="text-[10px] font-black opacity-20 uppercase mb-4">Live Activity</h5>
              {localBids.map(bid => (
                <div key={bid.id} className="flex justify-between items-center p-3 rounded-xl hover:bg-white/5 transition-all group">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-black">
                         {bid.userId.substring(0,2).toUpperCase()}
                      </div>
                      <span className="text-xs font-black">${bid.amount.toLocaleString()}</span>
                   </div>
                   <span className="text-[10px] opacity-20 group-hover:opacity-100 transition-all font-mono">{bid.timestamp}</span>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};
