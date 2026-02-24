import React, { useState } from 'react';
import { 
  Heart, 
  MapPin, 
  Share2, 
  Award, 
  MessageCircle,
  Phone,
  ArrowRight,
  Quote,
  Sparkles,
  Sun,
  Smile,
  Mail,
  Users,
  Globe,
  ChevronDown
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('activities');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [liked, setLiked] = useState(false);
  const [formData, setFormData] = useState({
    company: '',
    contact: ''
  });
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const institutionData = {
    name: "美好阳光公益基金会",
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=Sunshine&backgroundColor=ffedd5",
    rating: "5A级诚信组织",
    joinedDays: 856,
    summary: "我们相信每一份微小的善意都像一缕阳光。通过数字化连接，让大山里的孩子也能拥有照亮未来的光芒。",
    slogan: "专注儿童关爱，已为 12,850 个梦想点亮希望灯火",
    
    contact: {
      phone: "400-123-4567",
      email: "contact@sunshine.org",
      address: "广州市天河区数字化公益大厦 12 层"
    },

    tags: ["困境儿童守护", "暖心夕阳红", "暖冬行动", "商业向善"],
    serviceGroups: ["偏远山区儿童", "社区空巢老人", "身障自强青年"],

    stats: {
      totalValue: "1,258,000",
      activityCount: 142,
      helpedPeople: "12,850",
      merchantCount: 86,
      donorCount: 24,
      pointCount: 156,
      coverage: {
        provinces: 12,
        cities: 35,
        desc: "跨越 12 省 35 城"
      },
      platformActivities: [
        { name: "暖冬关爱", count: 12 },
        { name: "商业向善", count: 8 }
      ]
    },

    activities: [
      { id: 1, title: "2025暖冬行动：为山区孩子送去第一件羽绒服", status: "募集中", people: 1200, tag: "暖冬关爱", isPinned: true, image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=400", donor: "货拉拉" },
      { id: 2, title: "暖心助餐：让空巢老人不再'孤独就餐'", status: "进行中", people: 450, tag: "老人关爱", isPinned: true, image: "https://images.unsplash.com/photo-1581579438747-104c53d7fbc4?auto=format&fit=crop&q=80&w=400", donor: "麦当劳" },
      { id: 3, title: "'童'行万里：数字化教室援建计划", status: "已完成", people: 3200, tag: "儿童关爱", isPinned: false, image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=400", donor: "顺丰公益" }
    ],
    donors: [
      { name: "货拉拉公益", logo: "https://api.dicebear.com/7.x/initials/svg?seed=Lalamove", amount: "20.5w", date: "3天前", activities: 12, helped: 2400 },
      { name: "麦当劳叔叔之家", logo: "https://api.dicebear.com/7.x/initials/svg?seed=McD", amount: "15.0w", date: "1周前", activities: 8, helped: 1500 },
      { name: "顺丰莲花行动", logo: "https://api.dicebear.com/7.x/initials/svg?seed=SF", amount: "52.8w", date: "2周前", activities: 24, helped: 5200 }
    ],
    comments: [
      { user: "志愿者·小夏", content: "看到小阿布拆开包裹时的眼神，我瞬间明白了公益的意义。那不是施舍，是生命的回响。", time: "2026-02-04" },
      { user: "受助人·张奶奶", content: "谢谢这些后生仔，送来的热饭很软，心里更暖。我这老太婆也感受到了被惦记的滋味。", time: "2026-01-28" }
    ]
  };

  const handleSubmit = () => {
    if (formData.company.trim() && formData.contact.trim()) {
      setSubmitSuccess(true);
      setTimeout(() => {
        setShowApplyModal(false);
        setSubmitSuccess(false);
        setFormData({ company: '', contact: '' });
      }, 2000);
    }
  };

  const handleShare = () => {
    const text = `我发现了一个很有意义的公益组织：${institutionData.name}，${institutionData.slogan}`;
    if (navigator.share) {
      navigator.share({
        title: institutionData.name,
        text: text,
        url: window.location.href
      });
    } else {
      alert(text);
    }
  };

  const handleCall = () => {
    window.location.href = `tel:${institutionData.contact.phone}`;
  };

  return (
    <div className="max-w-md mx-auto bg-[#FFFBF7] min-h-screen pb-32 font-sans text-gray-800 overflow-x-hidden selection:bg-orange-100">
      
      {/* 顶部艺术化页眉 */}
      <div className="relative h-72 w-full bg-gradient-to-b from-[#FFD8A8] to-[#FFFBF7] overflow-hidden">
        <div className="absolute top-10 right-10 opacity-30 animate-pulse">
           <Sun size={80} className="text-orange-300" />
        </div>
        <div className="absolute -left-10 -top-10 w-40 h-40 bg-white/30 rounded-full blur-3xl"></div>
        
        <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-20">
          <div className="bg-white/40 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 border border-white/20">
             <Smile size={14} className="text-orange-600" />
             <span className="text-[10px] font-bold text-orange-800">传递善意中...</span>
          </div>
          <button 
            onClick={handleShare}
            className="p-2.5 bg-white/60 backdrop-blur-md rounded-full text-orange-800 shadow-sm transition-transform active:scale-90"
          >
            <Share2 size={18} />
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 320" className="w-full h-24 text-[#FFFBF7] fill-current">
            <path d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,128C960,139,1056,181,1152,197.3C1248,213,1344,203,1392,197.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
      </div>

      {/* 机构卡片 */}
      <div className="relative -mt-36 px-5 z-10">
        <div className="bg-white rounded-[40px] p-7 shadow-xl shadow-orange-100/50 border border-orange-50/50">
          <div className="flex justify-between items-start">
            <div className="w-16 h-16 rounded-2xl border-[3px] border-white shadow-lg overflow-hidden bg-white -mt-12 transform transition-transform hover:rotate-1">
              <img src={institutionData.logo} alt="logo" className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className="flex items-center gap-1 px-2.5 py-1 bg-orange-50 text-orange-700 rounded-full text-[9px] font-bold ring-1 ring-orange-100">
                <Award size={10} className="fill-orange-700/20" /> {institutionData.rating}
              </span>
              <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-[9px] font-bold ring-1 ring-blue-100">
                入驻 {institutionData.joinedDays} 天
              </span>
            </div>
          </div>

          <h1 className="text-xl font-black mt-4 tracking-tight text-gray-800">{institutionData.name}</h1>
          
          <div className="mt-4 relative group">
            <div className="absolute -left-2 top-0 h-full w-1 bg-orange-400 rounded-full"></div>
            <div className="pl-4">
               <p className="text-gray-800 text-sm font-bold leading-relaxed italic">
                " {institutionData.slogan} "
              </p>
            </div>
            <Sparkles size={16} className="absolute -right-2 -bottom-2 text-orange-300 animate-bounce" />
          </div>

          <div className="flex flex-wrap gap-2 mt-5">
            {institutionData.serviceGroups.map(tag => (
              <span key={tag} className="text-[10px] font-bold text-gray-500 bg-[#FDF8F3] border border-[#F2E8DF] px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>

          <p className="text-gray-500 text-[13px] mt-4 leading-relaxed font-medium">
            {institutionData.summary}
          </p>

          <div className="mt-4 pt-4 border-t border-gray-50 space-y-2">
            <div className="flex items-center gap-2 text-[11px] text-gray-400">
               <MapPin size={12} className="text-orange-300" /> {institutionData.contact.address}
            </div>
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2 text-[11px] text-gray-400">
                  <Phone size={12} className="text-orange-300" /> {institutionData.contact.phone}
               </div>
               <div className="flex items-center gap-2 text-[11px] text-gray-400">
                  <Mail size={12} className="text-orange-300" /> {institutionData.contact.email}
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* 数据汇总 */}
      <div className="px-5 mt-10">
        <div className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="flex items-center gap-2 mb-8">
             <div className="w-1.5 h-6 bg-orange-500 rounded-full"></div>
             <h3 className="text-base font-black text-gray-800">爱心成效数据</h3>
          </div>

          <div className="grid grid-cols-3 gap-y-10">
            <div className="text-center">
              <p className="text-[10px] text-gray-400 font-bold mb-1">派发金额</p>
              <p className="text-lg font-black text-orange-600">¥{institutionData.stats.totalValue}</p>
            </div>
            <div className="text-center border-x border-gray-50 px-2">
              <p className="text-[10px] text-gray-400 font-bold mb-1">帮扶人次</p>
              <p className="text-lg font-black text-gray-800">{institutionData.stats.helpedPeople}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-gray-400 font-bold mb-1">发起活动</p>
              <p className="text-lg font-black text-gray-800">{institutionData.stats.activityCount}</p>
            </div>
            
            <div className="text-center pt-2">
              <p className="text-[10px] text-gray-400 font-bold mb-1">合作商家数</p>
              <p className="text-lg font-black text-gray-800">{institutionData.stats.merchantCount}</p>
            </div>
            <div className="text-center border-x border-gray-50 px-2 pt-2">
              <p className="text-[10px] text-gray-400 font-bold mb-1">捐赠方数</p>
              <p className="text-lg font-black text-gray-800">{institutionData.stats.donorCount}</p>
            </div>
            <div className="text-center pt-2">
              <p className="text-[10px] text-gray-400 font-bold mb-1">线下网点</p>
              <p className="text-lg font-black text-gray-800">{institutionData.stats.pointCount}</p>
            </div>
          </div>

          <div className="mt-8 flex gap-3">
             {institutionData.stats.platformActivities.map(p => (
               <div key={p.name} className="flex-1 bg-orange-50/50 rounded-2xl p-3 flex flex-col items-center">
                  <span className="text-[9px] font-bold text-orange-800/60 mb-1">{p.name}活动</span>
                  <span className="text-sm font-black text-orange-700">{p.count} 场</span>
               </div>
             ))}
          </div>
          
          <div className="mt-8 h-40 w-full bg-[#FAFAFA] rounded-[24px] overflow-hidden relative border border-gray-100">
             <div className="absolute top-4 left-4 z-10">
                <p className="text-[11px] font-black text-gray-800 flex items-center gap-1">
                   <Globe size={12} className="text-blue-500" /> 覆盖地域：{institutionData.stats.coverage.desc}
                </p>
             </div>
             <div className="w-full h-full flex items-center justify-center opacity-10">
                <MapPin size={100} className="text-blue-300" />
             </div>
             <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                <p className="text-[10px] text-blue-400 font-medium italic">
                  可视化图示：当前执行地涉及多个省份，展示全国地图分布热力...
                </p>
             </div>
          </div>
        </div>
      </div>

      {/* 页签切换 */}
      <div className="mt-12 flex px-7 gap-8 sticky top-0 bg-[#FFFBF7]/80 backdrop-blur-md z-30 py-4">
        <button onClick={() => setActiveTab('activities')} className="relative group">
          <span className={`text-sm font-black transition-all ${activeTab === 'activities' ? 'text-gray-800' : 'text-gray-400'}`}>发起的活动</span>
          {activeTab === 'activities' && <div className="absolute -bottom-1 left-0 right-0 h-1 bg-orange-500 rounded-full"></div>}
        </button>
        <button onClick={() => setActiveTab('donors')} className="relative group">
          <span className={`text-sm font-black transition-all ${activeTab === 'donors' ? 'text-gray-800' : 'text-gray-400'}`}>合作捐赠商家</span>
          {activeTab === 'donors' && <div className="absolute -bottom-1 left-0 right-0 h-1 bg-orange-500 rounded-full"></div>}
        </button>
        <button onClick={() => setActiveTab('comments')} className="relative group">
          <span className={`text-sm font-black transition-all ${activeTab === 'comments' ? 'text-gray-800' : 'text-gray-400'}`}>用户留言</span>
          {activeTab === 'comments' && <div className="absolute -bottom-1 left-0 right-0 h-1 bg-orange-500 rounded-full"></div>}
        </button>
      </div>

      {/* 列表展示区 */}
      <div className="px-5 mt-6">
        {activeTab === 'activities' && (
          <div className="space-y-5 pb-10">
            {institutionData.activities.map(act => (
              <div key={act.id} className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-50 group cursor-pointer">
                <div className="relative h-48 w-full overflow-hidden">
                  <img src={act.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="act" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {act.isPinned && <span className="bg-orange-500 text-white text-[10px] px-3 py-1 rounded-full font-bold shadow-lg">置顶活动</span>}
                    <span className="bg-black/30 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-full font-bold">{act.tag}</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <h4 className="font-bold leading-tight">{act.title}</h4>
                  </div>
                </div>
                <div className="p-5 bg-white space-y-3">
                   <div className="flex justify-between items-center text-[11px] text-gray-400">
                      <div className="flex items-center gap-1 font-bold">
                        <Heart size={12} className="text-red-400" /> 资助方：{act.donor}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users size={12} /> {act.people} 人获得帮扶
                      </div>
                   </div>
                   <div className="flex justify-between items-center">
                      <div className="flex gap-1">
                         <span className="text-[9px] text-blue-500 bg-blue-50 px-2 py-0.5 rounded-md">价值主张：社区融入</span>
                      </div>
                      <button className="flex items-center gap-1 text-orange-600 text-xs font-bold hover:text-orange-700">
                        详情 <ArrowRight size={14} />
                      </button>
                   </div>
                </div>
              </div>
            ))}
            <div className="pt-4 flex justify-center">
               <button className="flex items-center gap-2 px-8 py-3 bg-white border border-gray-100 rounded-full text-xs font-bold text-gray-400 hover:text-orange-500 hover:border-orange-100 transition-all shadow-sm active:scale-95">
                 查看更多活动 <ChevronDown size={14} />
               </button>
            </div>
          </div>
        )}

        {activeTab === 'donors' && (
          <div className="space-y-4 pb-10">
            {institutionData.donors.map((donor, idx) => (
              <div key={idx} className="bg-white rounded-[28px] p-5 flex items-center justify-between shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#FFFBF7] flex items-center justify-center overflow-hidden border border-orange-50">
                    <img src={donor.logo} className="w-10 h-10 object-contain" alt="donor" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-gray-800">{donor.name}</h4>
                    <p className="text-[10px] text-gray-400 mt-1 italic">最近捐赠：{donor.date}</p>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-xs font-black text-orange-500 tracking-tighter">¥{donor.amount}</p>
                  <p className="text-[9px] text-gray-300 font-bold uppercase tracking-widest">{donor.activities}次资助 / {donor.helped}人次</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'comments' && (
          <div className="space-y-6 pb-10">
            {institutionData.comments.map((comment, idx) => (
              <div key={idx} className="bg-white rounded-[28px] p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-pink-400 flex items-center justify-center text-white text-[10px] font-black">
                      {comment.user[comment.user.length-1]}
                    </div>
                    <span className="text-xs font-black text-gray-700">{comment.user}</span>
                  </div>
                  <span className="text-[10px] text-gray-300 font-bold tracking-tighter">{comment.time}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed font-medium">"{comment.content}"</p>
                <div className="mt-5 pt-4 border-t border-dashed border-gray-100 flex items-center justify-between">
                   <span className="text-[10px] text-orange-600 bg-orange-50 px-3 py-1 rounded-full font-black italic">精选温暖回响</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 底部悬浮 */}
      <div className="fixed bottom-6 left-5 right-5 z-40 max-w-md mx-auto">
        <div className="bg-white/90 backdrop-blur-2xl rounded-[32px] p-3 shadow-2xl shadow-orange-200/50 border border-white flex gap-3">
          <button 
            onClick={() => setLiked(!liked)}
            className={`flex-none w-14 h-14 rounded-[24px] flex items-center justify-center transition-all active:scale-90 ${liked ? 'bg-red-50 text-red-500 border border-red-100' : 'bg-gray-50 text-gray-400'}`}
          >
            <Heart size={20} fill={liked ? "currentColor" : "none"} />
          </button>
          <button 
            onClick={() => setShowApplyModal(true)}
            className="flex-1 bg-gray-900 text-white rounded-[24px] font-black text-sm py-4 shadow-xl shadow-gray-200 flex items-center justify-center gap-2 active:scale-95 transition-all hover:bg-gray-800"
          >
            申请加入资助方
          </button>
          <button 
            onClick={handleCall}
            className="flex-none w-14 h-14 rounded-[24px] bg-orange-500 text-white flex items-center justify-center shadow-xl shadow-orange-200 active:scale-90 transition-all hover:bg-orange-600"
          >
            <Phone size={20} />
          </button>
        </div>
      </div>

      {/* 申请弹窗 */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-12 bg-black/60 backdrop-blur-sm">
           <div className="bg-white rounded-[48px] w-full max-w-sm p-10 shadow-2xl animate-in slide-in-from-bottom duration-500">
              <div className="w-16 h-1.5 bg-gray-100 rounded-full mx-auto mb-8"></div>
              
              {submitSuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-black text-gray-800">申请已提交</h3>
                  <p className="text-gray-400 text-sm mt-2">感谢您的申请，我们将尽快与您联系</p>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-black mb-3 text-gray-800 tracking-tight">建立资助联络</h3>
                  <p className="text-gray-400 text-sm mb-8 leading-relaxed">申请后，机构负责人将通过平台联系您，探讨捐赠合作细节。</p>
                  
                  <div className="space-y-6">
                    <div className="relative">
                      <label className="text-[10px] font-black text-orange-500 absolute -top-2 left-4 bg-white px-1 uppercase tracking-widest">企业/资助方名称</label>
                      <input 
                        type="text" 
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl px-5 py-4 text-sm outline-none font-bold focus:border-orange-200 transition-colors" 
                        placeholder="请输入企业全称" 
                      />
                    </div>
                    <div className="relative">
                      <label className="text-[10px] font-black text-orange-500 absolute -top-2 left-4 bg-white px-1 uppercase tracking-widest">联系人 & 电话</label>
                      <input 
                        type="tel" 
                        value={formData.contact}
                        onChange={(e) => setFormData({...formData, contact: e.target.value})}
                        className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl px-5 py-4 text-sm outline-none font-bold focus:border-orange-200 transition-colors" 
                        placeholder="负责人姓名及号码" 
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 mt-10">
                    <button 
                      onClick={() => setShowApplyModal(false)} 
                      className="flex-1 py-4 text-sm font-black text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      取消
                    </button>
                    <button 
                      onClick={handleSubmit}
                      className="flex-[2.5] py-4 bg-orange-500 text-white rounded-[24px] text-sm font-black shadow-xl shadow-orange-200 active:scale-95 transition-all hover:bg-orange-600"
                    >
                      提交申请意向
                    </button>
                  </div>
                </>
              )}
           </div>
        </div>
      )}
    </div>
  );
};

export default App;
