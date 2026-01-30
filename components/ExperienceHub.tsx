
import React, { useState } from 'react';
import { Play, Users, Clock, Radio, Calendar, Sparkles, MessageSquare, ShoppingCart, Award, VideoOff } from 'lucide-react';
import { Course, LiveEvent, Product } from '../types';

interface ExperienceHubProps {
  courses: Course[];
  events: LiveEvent[];
  featuredProducts: Product[];
  theme: any;
  lang: 'vi' | 'en';
}

export const ExperienceHub: React.FC<ExperienceHubProps> = ({ courses, events, featuredProducts, theme, lang }) => {
  const [activeTab, setActiveTab] = useState<'learn' | 'live'>('live');

  const mainEvent = events && events.length > 0 ? events[0] : null;

  return (
    <div className="p-8 space-y-12 animate-in fade-in duration-700">
      {/* Tab Navigation */}
      <div className="flex gap-4 p-1 bg-slate-500/5 rounded-2xl w-fit">
        <button 
          onClick={() => setActiveTab('live')}
          className={`px-8 py-3 rounded-xl text-sm font-black transition-all flex items-center gap-2
            ${activeTab === 'live' ? 'bg-white text-slate-900 shadow-xl' : 'opacity-40 hover:opacity-100'}`}
        >
          <Radio size={18} className={activeTab === 'live' ? 'text-rose-500' : ''} />
          {lang === 'vi' ? 'Sự kiện trực tiếp' : 'Live Experiences'}
        </button>
        <button 
          onClick={() => setActiveTab('learn')}
          className={`px-8 py-3 rounded-xl text-sm font-black transition-all flex items-center gap-2
            ${activeTab === 'learn' ? 'bg-white text-slate-900 shadow-xl' : 'opacity-40 hover:opacity-100'}`}
        >
          <Award size={18} className={activeTab === 'learn' ? 'text-indigo-500' : ''} />
          {lang === 'vi' ? 'Học viện thời trang' : 'Fashion Academy'}
        </button>
      </div>

      {activeTab === 'live' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Stage */}
          <div className="lg:col-span-8 space-y-8">
            {mainEvent ? (
              <div className="aspect-video bg-black rounded-[3rem] overflow-hidden relative shadow-2xl group border-4 border-white/10">
                <img 
                  src={mainEvent.thumbnail} 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000" 
                  alt="Live Stream"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                
                <div className="absolute top-6 left-6 flex items-center gap-3">
                  <span className="px-4 py-1.5 bg-rose-600 text-white text-[10px] font-black rounded-full flex items-center gap-2 animate-pulse">
                    <div className="w-2 h-2 bg-white rounded-full" /> LIVE
                  </span>
                  <span className="px-4 py-1.5 bg-black/40 backdrop-blur-md text-white text-[10px] font-black rounded-full flex items-center gap-2">
                    <Users size={12} /> {mainEvent.viewerCount?.toLocaleString()}
                  </span>
                </div>

                <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
                  <div className="max-w-md">
                     <h3 className="text-3xl font-black text-white mb-2">{mainEvent.title}</h3>
                     <p className="text-white/60 text-sm font-medium">Host: Elena Rossi • Exclusive Summer Runway</p>
                  </div>
                  <div className="flex gap-3">
                     <button className="p-4 bg-white/10 backdrop-blur-md text-white rounded-full hover:bg-white/20 transition-all">
                        <MessageSquare size={24} />
                     </button>
                     <button className="p-4 bg-indigo-600 text-white rounded-full hover:scale-110 transition-all shadow-xl shadow-indigo-600/20">
                        <Play size={24} fill="white" />
                     </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="aspect-video bg-slate-900 rounded-[3rem] flex flex-col items-center justify-center border-4 border-white/5">
                <VideoOff size={48} className="text-white/20 mb-4" />
                <p className="text-white/40 font-black uppercase tracking-widest">{lang === 'vi' ? 'Không có sự kiện trực tiếp' : 'No Live Events Found'}</p>
              </div>
            )}

            {/* Upcoming Section */}
            <div>
               <h4 className="text-xl font-black mb-6">{lang === 'vi' ? 'Sự kiện sắp tới' : 'Upcoming Schedule'}</h4>
               {events.length > 1 ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {events.slice(1).map(e => (
                      <div key={e.id} className={`${theme.card} flex gap-6 p-4 items-center`}>
                         <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                            <img src={e.thumbnail} className="w-full h-full object-cover" />
                         </div>
                         <div>
                            <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1">{e.type}</p>
                            <h5 className="font-bold mb-2 line-clamp-1">{e.title}</h5>
                            <div className="flex items-center gap-4 text-[10px] opacity-40 font-bold">
                               <span className="flex items-center gap-1"><Calendar size={12}/> {e.startTime}</span>
                            </div>
                         </div>
                      </div>
                    ))}
                 </div>
               ) : (
                 <p className="text-sm opacity-40 italic">{lang === 'vi' ? 'Hiện không có lịch trình sắp tới.' : 'No upcoming schedules at the moment.'}</p>
               )}
            </div>
          </div>

          {/* Shoppable Sidebar */}
          <div className="lg:col-span-4 space-y-6">
             <div className="bg-slate-500/5 rounded-[2.5rem] p-8 border border-slate-500/10">
                <div className="flex items-center justify-between mb-8">
                   <h4 className="text-lg font-black">{lang === 'vi' ? 'Đang trình diễn' : 'Shoppable Now'}</h4>
                   <Sparkles className="text-amber-500" size={20} />
                </div>
                <div className="space-y-6">
                   {featuredProducts.length > 0 ? (
                     featuredProducts.slice(0, 3).map(p => (
                       <div key={p.id} className="group flex gap-4 p-3 bg-white/50 backdrop-blur-sm rounded-2xl border border-white hover:border-indigo-500/30 transition-all">
                          <div className="w-20 h-20 rounded-xl overflow-hidden shadow-sm">
                             <img src={p.image} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1">
                             <h5 className="text-xs font-black line-clamp-1 mb-1">{p.name}</h5>
                             <p className="text-sm font-black text-indigo-600">${p.price}</p>
                             <button className="mt-2 flex items-center gap-1 text-[10px] font-black uppercase text-slate-400 group-hover:text-indigo-600 transition-colors">
                                <ShoppingCart size={12} /> Buy in stream
                             </button>
                          </div>
                       </div>
                     ))
                   ) : (
                     <p className="text-xs opacity-40 italic">{lang === 'vi' ? 'Chưa có sản phẩm đề xuất.' : 'No featured products yet.'}</p>
                   )}
                </div>
                <button className={`w-full py-4 mt-8 ${theme.button} text-xs font-black rounded-2xl`}>
                   VIEW ALL STREAM DEALS
                </button>
             </div>

             <div className="p-8 bg-gradient-to-br from-slate-900 to-indigo-900 rounded-[2.5rem] text-white">
                <h4 className="text-xl font-black mb-4">Join Exclusive Workshop</h4>
                <p className="text-sm opacity-60 mb-6">Learn styling techniques from world-class designers. Limited spots available.</p>
                <div className="flex -space-x-3 mb-6">
                   {[1,2,3,4].map(i => (
                     <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i+10}`} />
                     </div>
                   ))}
                   <div className="w-10 h-10 rounded-full bg-indigo-500 border-2 border-slate-900 flex items-center justify-center text-[10px] font-black">+42</div>
                </div>
                <button className="w-full py-3 bg-white text-slate-900 rounded-xl font-black text-xs hover:scale-105 transition-all">
                   RESERVE YOUR SPOT
                </button>
             </div>
          </div>
        </div>
      )}

      {activeTab === 'learn' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {courses.length > 0 ? (
             courses.map(course => (
               <div key={course.id} className={`${theme.card} group overflow-hidden`}>
                  <div className="aspect-video relative overflow-hidden">
                     <img src={course.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                     <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all flex items-center justify-center">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center scale-0 group-hover:scale-100 transition-all duration-500">
                           <Play size={20} fill="#000" />
                        </div>
                     </div>
                     <div className="absolute bottom-4 left-4">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-[10px] font-black rounded-full shadow-sm">
                           {course.lessons} LESSONS
                        </span>
                     </div>
                  </div>
                  <div className="p-6">
                     <h4 className="text-lg font-black mb-3 group-hover:text-indigo-600 transition-colors">{course.title}</h4>
                     <div className="flex items-center justify-between opacity-50 text-[10px] font-bold uppercase tracking-wider">
                        <span className="flex items-center gap-1"><Users size={12} /> {course.enrolled.toLocaleString()} Enrolled</span>
                        <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
                     </div>
                     <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                           <div className="w-8 h-8 rounded-full bg-slate-100 overflow-hidden">
                              <img src={`https://i.pravatar.cc/100?u=${course.instructor}`} />
                           </div>
                           <span className="text-[10px] font-black">{course.instructor}</span>
                        </div>
                        <button className="text-[10px] font-black text-indigo-600 hover:underline">LEARN MORE</button>
                     </div>
                  </div>
               </div>
             ))
           ) : (
             <div className="col-span-full py-20 text-center">
                <p className="text-sm opacity-40 italic">{lang === 'vi' ? 'Không tìm thấy khóa học nào.' : 'No courses found.'}</p>
             </div>
           )}
        </div>
      )}
    </div>
  );
};
