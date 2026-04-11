import React, { useState } from 'react';
import { Shield, Zap, Target, ChevronRight, Menu, X, Star, Send, Trophy, Heart, FileSearch, Database, FlaskConical, Skull, Wheat, Activity, CheckCircle2, Mail } from 'lucide-react';

// === 圖片防呆機制：使用本地 SVG data URI，確保備援永不失效 ===
const FALLBACK_IMG = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23FFE600'/><rect x='20' y='20' width='760' height='560' fill='none' stroke='%23000' stroke-width='12'/><text x='400' y='300' font-family='Impact,sans-serif' font-size='90' font-weight='900' fill='%23000' text-anchor='middle' font-style='italic'>ARMED BURGER</text><text x='400' y='380' font-family='Arial,sans-serif' font-size='32' font-weight='900' fill='%23E11' text-anchor='middle'>圖片補給中...</text></svg>";
const handleImgError = (e) => {
  if (e.target.src !== FALLBACK_IMG) {
    e.target.src = FALLBACK_IMG;
  }
};

// === 表單送出端點：部署前請替換為實際 endpoint (Formspree / EmailJS / 自家 API) ===
const FORM_ENDPOINT = 'https://formspree.io/f/REPLACE_WITH_YOUR_ID';

// ==========================================
// 1. 靜態數據庫 (移至元件外部，避免每次渲染重複建立)
// ==========================================
const menuData = {
  MAIN: [
    { id: 'og', name: '經典惡棍牛', eng: 'THE OG VILLAIN', price: '280', stats: { p: 90, j: 85, s: 80 }, tags: ['人氣最高'], img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800', anatomy: [{l:'BUN', d:'48H發酵手工布里歐'}, {l:'CORE', d:'6oz 100%美國Prime熟成牛'}, {l:'SAUCE', d:'惡棍密醬'}] },
    { id: 'pb', name: '熔岩花生核彈', eng: 'PEANUT BUTTER NUKE', price: '320', stats: { p: 95, j: 90, s: 100 }, tags: ['罪惡爆表'], img: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800', anatomy: [{l:'BUN', d:'經典白麵包'}, {l:'CORE', d:'2.5cm超厚肉餅'}, {l:'SAUCE', d:'顆粒感超濃花生醬'}] },
    { id: 'fire', name: '烈焰復仇雞', eng: 'SPICY FIREBIRD', price: '260', stats: { p: 85, j: 95, s: 75 }, tags: ['噴火預警'], img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800', anatomy: [{l:'CORE', d:'酪乳浸泡24H去骨雞腿'}, {l:'ARMOR', d:'蜂巢狀極致酥脆外皮'}] },
    { id: 'blue', name: '藍色憂鬱炸彈', eng: 'BLUE CHEESE BOMBER', price: '340', stats: { p: 80, j: 88, s: 95 }, tags: ['重度起司'], img: 'https://images.unsplash.com/photo-1550317144-b38c5f077391?auto=format&fit=crop&q=80&w=800', anatomy: [{l:'BUN', d:'特製竹炭黑麵包'}, {l:'ARMOR', d:'丹麥藍起司 (Blue Cheese)'}] },
    { id: 'gold', name: '黑金戰術', eng: 'TRUFFLE BLACK GOLD', price: '380', stats: { p: 85, j: 92, s: 85 }, tags: ['極致奢華'], img: 'https://images.unsplash.com/photo-1512152272829-e3139592d56f?auto=format&fit=crop&q=80&w=800', anatomy: [{l:'CORE', d:'澳洲和牛混肉排'}, {l:'SAUCE', d:'義大利黑松露奶油醬'}] },
    { id: 'kraken', name: '海陸雙重打擊', eng: 'SURF & TURF KRAKEN', price: '420', stats: { p: 100, j: 98, s: 90 }, tags: ['海王限定'], img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&q=80&w=800', anatomy: [{l:'CORE', d:'6oz牛肉餅 + 兩隻酥炸大草蝦'}, {l:'GEAR', d:'現磨酪梨泥'}] },
    { id: 'dest', name: '終極毀滅者', eng: 'ULTIMATE DESTROYER', price: '480', stats: { p: 98, j: 95, s: 99 }, tags: ['大胃王挑戰'], img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800', anatomy: [{l:'CORE', d:'三層牛肉餅 (18oz)'}, {l:'ARMOR', d:'太陽蛋 + 四片培根'}] },
    { id: 'cloud', name: '迷幻蘑菇雲', eng: 'MUSHROOM CLOUD', price: '280', stats: { p: 75, j: 80, s: 60 }, tags: ['蔬食戰備'], img: 'https://images.unsplash.com/photo-1520201163981-8cc95007dd2a?auto=format&fit=crop&q=80&w=800', anatomy: [{l:'CORE', d:'整朵厚切波特貝勒菇'}, {l:'SAUCE', d:'大蒜香草醬'}] }
  ],
  SIDES: [
    { id: 'fries', name: '戰術薯條 (重裝)', eng: 'TACTICAL FRIES', price: '160', stats: { p: 70, j: 60, s: 85 }, tags: ['必點'], img: 'https://images.unsplash.com/photo-1630384066272-17124ff37e01?auto=format&fit=crop&q=80&w=800', anatomy: [{l:'LOAD', d:'碎牛肉末+醃辣椒'}, {l:'DIP', d:'熱起司醬與酸奶'}] },
    { id: 'ring', name: '洋蔥爆裂彈', eng: 'ONION BOMBS', price: '140', stats: { p: 65, j: 40, s: 70 }, tags: ['極致酥脆'], img: 'https://images.unsplash.com/photo-1639148001047-3604f9010341?auto=format&fit=crop&q=80&w=800', anatomy: [{l:'ARMOR', d:'低溫麥香啤酒麵衣'}] }
  ],
  FUEL: [
    { id: 'cola', name: '碳酸電擊 (可樂)', eng: 'CARBONIC SHOCK', price: '60', stats: { p: 60, j: 100, s: 40 }, tags: ['冷卻補給'], img: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&q=80&w=800', anatomy: [{l:'FUEL', d:'原廠高壓氣泡焦糖'}] },
    { id: 'soda', name: '柑橘超新星 (汽水)', eng: 'CITRUS SUPERNOVA', price: '60', stats: { p: 50, j: 100, s: 30 }, tags: ['清爽'], img: 'https://images.unsplash.com/photo-1543253687-c931c8e01820?auto=format&fit=crop&q=80&w=800', anatomy: [{l:'FUEL', d:'新鮮檸檬與青檸濃縮'}] },
    { id: 'tea', name: '極地偵查冰茶', eng: 'ARCTIC RECON TEA', price: '70', stats: { p: 40, j: 100, s: 0 }, tags: ['無糖'], img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=800', anatomy: [{l:'FUEL', d:'12H冷萃阿薩姆紅茶'}] },
    { id: 'brew', name: '高壓萃取咖啡', eng: 'VOLTAGE BREW', price: '90', stats: { p: 100, j: 100, s: 10 }, tags: ['咖啡因充能'], img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800', anatomy: [{l:'FUEL', d:'9巴大氣壓力瞬間萃取'}] },
    { id: 'shake', name: '巧克力黑洞奶昔', eng: 'BLACK HOLE SHAKE', price: '180', stats: { p: 50, j: 100, s: 150 }, tags: ['甜點魔王'], img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800', anatomy: [{l:'BASE', d:'70%黑巧克力+布朗尼塊'}] }
  ]
};

// ==========================================
// 2. 視圖模組化 (拆分元件，讓主程式碼更乾淨)
// ==========================================

// --- 首頁視圖 ---
const HomeView = ({ setCurrentView }) => (
  <>
    <section className="relative pt-32 pb-20 px-6 bg-[#FFE600] border-b-8 border-black overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
        <div className="animate-bounce mb-6"><span className="bg-red-600 text-white font-black px-6 py-2 border-4 border-black -rotate-3 block text-2xl shadow-[6px_6px_0_black]">警告：肉汁即將引爆！</span></div>
        <h1 className="text-7xl md:text-[10rem] font-black leading-none tracking-tighter mb-4 italic comic-text-shadow">味覺大爆炸</h1>
        <p className="text-2xl md:text-3xl font-black bg-black text-white px-6 py-2 transform rotate-1 mb-12 shadow-[8px_8px_0_#0094FF]">不想做無聊漢堡，我們要味覺的暴力美學。</p>
        <div className="relative w-full max-w-2xl group flex flex-col items-center">
           <div className="absolute inset-0 bg-red-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
           <div className="relative border-8 border-black bg-white p-4 shadow-[15px_15px_0_black] transform group-hover:-rotate-2 transition-transform mb-12 aspect-video">
              {/* 首頁大圖不需要 lazy loading */}
              <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1200" alt="Hero Burger" onError={handleImgError} className="w-full h-full object-cover pop-filter" />
              <div className="absolute -bottom-8 -right-8 bg-[#0094FF] text-white p-6 border-4 border-black font-black text-4xl shadow-[6px_6px_0_black] rotate-6">爆炸美味!</div>
           </div>
           <button onClick={() => setCurrentView('MENU')} className="relative bg-red-600 text-white text-4xl font-black py-6 px-12 border-4 border-black shadow-[10px_10px_0_black] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all group overflow-hidden">
              <span className="relative z-10 flex items-center gap-4">完整武裝清冊 <ChevronRight size={40} strokeWidth={4} /></span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform"></div>
           </button>
        </div>
      </div>
      <div className="absolute top-1/2 left-0 text-[20rem] font-black text-black opacity-5 -translate-y-1/2 select-none pointer-events-none italic">HUNGRY</div>
    </section>

    <div className="bg-black text-[#FFE600] py-4 border-b-4 border-black overflow-hidden flex whitespace-nowrap">
      <div className="animate-marquee flex gap-20 items-center text-2xl font-black uppercase">
        <span>● 拒絕軟爛麵包</span><span>● 100% 熟成原塊牛</span><span>● 每一口都是暴力美學</span><span>● 內有惡堡，小心上癮</span>
        <span>● 拒絕軟爛麵包</span><span>● 100% 熟成原塊牛</span><span>● 每一口都是暴力美學</span><span>● 內有惡堡，小心上癮</span>
      </div>
    </div>

    <section className="py-24 px-6 max-w-7xl mx-auto">
      <h2 className="text-6xl font-black text-center mb-16 underline decoration-[#FFE600] decoration-8 underline-offset-8 text-black">品牌誕生故事</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <ComicPanel title="爆炸瞬間" desc="凌晨一點的秘密廚房，我們引發了一場關於肉汁與起司的化學反應。" img="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600" color="bg-white" />
        <ComicPanel title="終極使命" desc="受夠了那些死氣沉沉的連鎖店漢堡？我們決定創造出真正的「味覺怪物」。" img="https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?auto=format&fit=crop&q=80&w=600" color="bg-[#0094FF]" dark />
        <ComicPanel title="華麗報復" desc="這不是一頓快餐，這是我們對平庸、無趣、冷冰冰食物最完美的報復。" img="https://images.unsplash.com/photo-1603064894464-a69076046162?auto=format&fit=crop&q=80&w=600" color="bg-red-600" dark />
      </div>
    </section>

    <section className="py-24 bg-black text-white border-y-8 border-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-halftone"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
             <h2 className="text-7xl font-black text-[#FFE600] mb-8 leading-tight">漢堡怪獸<br/>構造解剖</h2>
             <div className="space-y-6">
               <SpecItem label="工藝麵包" detail="48小時低溫發酵的手工奶油布里歐，這就是最強支撐。" />
               <SpecItem label="動力核心" detail="100%美國Prime級熟成牛，每一口都是肉汁核爆。" />
               <SpecItem label="起司裝甲" detail="12個月熟成英式切達起司，提供完美的戰鬥防禦。" />
               <SpecItem label="靈魂醬汁" detail="秘密實驗室調製的惡棍密醬，誘發味覺連鎖反應。" />
             </div>
          </div>
          <div className="w-full lg:w-1/2 flex justify-center">
             <div className="w-80 h-[500px] border-8 border-[#FFE600] relative flex flex-col justify-between p-4 bg-white/5 backdrop-blur-sm shadow-[20px_20px_0_#FFE600]">
                <img src="https://images.unsplash.com/photo-1586816001966-79b736744398?auto=format&fit=crop&q=80&w=600" alt="Burger Anatomy" loading="lazy" onError={handleImgError} className="w-full h-full object-cover pop-filter opacity-80" />
                <div className="absolute top-1/2 -left-4 lg:-left-20 bg-red-600 text-white font-black px-4 py-1 border-2 border-black -rotate-12 uppercase tracking-tighter">多汁核心</div>
                <div className="absolute bottom-10 -right-4 lg:-right-20 bg-[#0094FF] text-white font-black px-4 py-1 border-2 border-black rotate-6 uppercase tracking-tighter">重裝底座</div>
             </div>
          </div>
        </div>
      </div>
    </section>
  </>
);

// --- 菜單視圖 ---
const MenuView = () => {
  const [menuTab, setMenuTab] = useState('MAIN');

  return (
    <div className="pt-24 min-h-screen bg-white">
      <header className="bg-[#FFE600] border-b-8 border-black p-12 overflow-hidden relative text-center">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-7xl md:text-9xl font-['Bangers'] tracking-tighter comic-text-shadow-blue">THE ARMORY</h1>
          <p className="text-3xl font-black bg-black text-white px-4 py-1 inline-block mt-4 -rotate-1 shadow-[6px_6px_0_#0094FF]">武裝清冊：選取你的味覺武器</p>
        </div>
      </header>
      <nav className="sticky top-24 z-30 bg-white border-b-4 border-black flex justify-center space-x-4 py-4 overflow-x-auto px-4">
        {['MAIN', 'SIDES', 'FUEL'].map(tab => (
          <button key={tab} onClick={() => setMenuTab(tab)} className={`px-8 py-4 border-4 border-black font-black text-xl whitespace-nowrap transition-all ${menuTab === tab ? 'bg-[#0094FF] text-white shadow-none translate-x-1 translate-y-1' : 'bg-white text-black shadow-[4px_4px_0_black] hover:-translate-y-1'}`}>
            {tab === 'MAIN' ? '主戰裝備' : tab === 'SIDES' ? '副餐支援' : '液態燃料'}
          </button>
        ))}
      </nav>
      <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {menuData[menuTab].map(item => (
          <div key={item.id} className="group relative bg-white border-4 border-black p-8 shadow-[12px_12px_0_black] hover:shadow-[16px_16px_0_black] transition-all overflow-hidden">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-1/2">
                <div className="aspect-square bg-slate-100 border-4 border-black flex items-center justify-center transition-all overflow-hidden">
                   <img src={item.img} alt={item.name} loading="lazy" onError={handleImgError} className="w-full h-full object-cover pop-filter group-hover:scale-110 transition-transform" />
                </div>
                <div className="mt-6 space-y-3">
                  <MenuStat label="豐富" value={item.stats.p} color="bg-red-500" />
                  <MenuStat label="滿足" value={item.stats.j} color="bg-blue-500" />
                  <MenuStat label="罪惡" value={item.stats.s} color="bg-black" />
                </div>
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-between">
                <div>
                  <h2 className="text-4xl font-['Bangers'] mb-1">{item.eng}</h2>
                  <h3 className="text-3xl font-black mb-4">{item.name}</h3>
                  <div className="space-y-2 mb-6 text-sm">
                    {item.anatomy.map((a, i) => (
                      <div key={i} className="flex gap-2 items-start"><span className="bg-black text-white text-[10px] font-black px-1 mt-1">{a.l}</span><p className="font-bold leading-tight">{a.d}</p></div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between border-t-4 border-black pt-6">
                  <span className="text-6xl font-['Bangers'] tracking-wide">${item.price}</span>
                  <div className="h-12 w-12 rounded-full border-4 border-black bg-[#FFE600] flex items-center justify-center rotate-12"><Zap size={24} /></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

// --- 機密檔案視圖 ---
const SourcesView = () => (
  <div className="pt-24 min-h-screen bg-[#F0F0F0]">
    <header className="bg-black text-[#FFE600] py-20 px-6 border-b-8 border-black relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 rotate-12 opacity-30 pointer-events-none">
         <div className="border-8 border-[#FFE600] px-8 py-4 text-7xl font-black italic uppercase">TOP SECRET</div>
      </div>
      <div className="max-w-7xl mx-auto relative z-10 text-center md:text-left">
        <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
          <Skull className="text-red-600" size={64} />
          <span className="text-3xl font-black bg-red-600 text-white px-4 py-1 italic tracking-widest uppercase">#味覺軍火工業報告</span>
        </div>
        <h1 className="text-7xl md:text-9xl font-black italic leading-none comic-text-shadow-red mb-4">機密檔案：<br/>重裝原料解譜</h1>
      </div>
    </header>
    <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        <SourceCard id="01" title="牛肉動力學" img="https://images.unsplash.com/photo-1606456455850-25e2439dff11?auto=format&fit=crop&q=80&w=600" icon={<Database size={32} />} color="text-[#0094FF]" tags={['100% PRIME', '21D AGING']}>100%美國Prime級熟成牛，70/30肥瘦比，產生核爆級梅納反應。</SourceCard>
        <SourceCard id="02" title="澱粉防禦裝甲" img="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600" icon={<Wheat size={32} />} color="text-[#FFE600]" tags={['BRIOCHE', '48H FERMENT']}>手工奶油布里歐。法國焦化奶油與低溫長時發酵，創造出極限支撐力。</SourceCard>
        <SourceCard id="03" title="發酵化學試劑" img="https://images.unsplash.com/photo-1472476449509-90f1e8dc4627?auto=format&fit=crop&q=80&w=600" icon={<FlaskConical size={32} />} color="text-red-600" tags={['SECRET SAUCE', '72H INFUSE']}>惡棍密醬。燻製墨西哥辣椒與12種辛香料，耗時72小時融合發酵。</SourceCard>
        <SourceCard id="04" title="熔岩防護層" img="https://images.unsplash.com/photo-1618164435735-414d3b060ce4?auto=format&fit=crop&q=80&w=600" icon={<Shield size={32} />} color="text-yellow-600" tags={['CHEDDAR', 'AGED']}>12個月熟成起司與瑞士艾曼塔。追求極致延展性與濃縮乳香。</SourceCard>
        <SourceCard id="05" title="黑金地下偵查" img="https://images.unsplash.com/photo-1600850056064-a8b380df8395?auto=format&fit=crop&q=80&w=600" icon={<FileSearch size={32} />} color="text-gray-900" tags={['TRUFFLE']}>義大利黑松露奶油與巨大波特貝勒菇。挖掘土地深處的純粹鮮味。</SourceCard>
        <SourceCard id="06" title="戰術纖維補給" img="https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&q=80&w=600" icon={<Activity size={32} />} color="text-green-600" tags={['AVOCADO']}>現磨熟成酪梨泥與墨西哥辣椒。為重口味戰場提供完美平衡。</SourceCard>
    </section>
  </div>
);

// --- 加入團隊視圖 ---
const JoinView = () => {
  // UX 優化：完整的表單狀態管理
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    position: '熱量工程師 (廚師)',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      // 部署前請將 FORM_ENDPOINT 替換為實際的表單收件 endpoint
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="relative bg-red-600 text-white py-24 px-6 border-b-8 border-black text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-halftone"></div>
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">
          <h1 className="text-8xl md:text-[10rem] font-black leading-none italic comic-text-shadow uppercase tracking-tighter">WE WANT YOU!</h1>
          <h2 className="text-4xl md:text-6xl font-black bg-black text-[#FFE600] px-8 py-4 border-4 border-[#FFE600] mt-8 rotate-2 shadow-[12px_12px_0_white] uppercase">招募味覺革命者</h2>
          <p className="mt-12 text-2xl font-bold max-w-3xl leading-relaxed bg-white text-black p-4 border-4 border-black">
            我們不需要聽話的員工，我們在找瘋狂的戰友。如果你也討厭軟爛、平庸、冷冰冰的連鎖文化，這裡是你的秘密基地。
          </p>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h3 className="text-6xl font-black text-center mb-16 italic underline decoration-red-600 decoration-8 underline-offset-8 uppercase">戰位編制</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <JobCard
            title="熱量工程師"
            eng="HEAT ENGINEER"
            desc="負責在鐵板上引發完美的梅納反應。這不是做飯，是精密的火力壓制。"
            skills={['精通鐵板火候', '對肉汁有強烈執著', '能忍受300度高溫戰場']}
            color="bg-white"
          />
          <JobCard
            title="前線指揮官"
            eng="FRONTLINE COMMANDER"
            desc="引導飢餓的平民進入補給狀態。你需要具備極強氣場與迷人的笑容。"
            skills={['反應速度極快', '能處理混亂現場', '熱愛與人類溝通']}
            color="bg-[#FFE600]"
          />
          <JobCard
            title="補給執行官"
            eng="SUPPLY OFFICER"
            desc="確保基地內原料皆為最高規格。你是品牌背後的影子領袖與採購守衛。"
            skills={['對食材近乎變態', '具備採購談判力', '對物流節奏精準掌控']}
            color="bg-[#0094FF]"
            dark
          />
        </div>
      </section>

      <section className="py-20 bg-black text-white border-y-8 border-black overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h2 className="text-6xl font-black mb-16 text-[#FFE600] italic underline">反抗軍專屬補給</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <BenefitItem icon={<Trophy className="text-[#FFE600]" />} title="英雄級薪資" desc="戰力越高，補給越多。我們從不虧待流汗的英雄。" />
            <BenefitItem icon={<Heart className="text-red-500" />} title="漢堡吃到飽" desc="你的身體就是武器，我們負責把你餵到滿載。" />
            <BenefitItem icon={<Zap className="text-[#0094FF]" />} title="極速授階" desc="沒有無聊的年資限制，只有實力與戰功說話。" />
            <BenefitItem icon={<Star className="text-white" />} title="專屬戰甲" desc="告別無聊制服，穿上最有品牌態度的武裝服飾。" />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h3 className="text-6xl font-black text-center mb-16 italic uppercase">革命路徑 (RECRUIT PATH)</h3>
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 relative">
           <div className="absolute top-1/2 left-0 w-full h-1 bg-black hidden md:block -z-10"></div>
           <StepBox num="01" title="提交投名狀" desc="填寫下方的申請表，向基地發射你的求職信號。" />
           <StepBox num="02" title="戰鬥面談" desc="進入基地與指揮官進行面對面實力評估。" />
           <StepBox num="03" title="新兵集訓" desc="為期一週的味覺暴力密集訓練，熟悉所有武裝。" />
           <StepBox num="04" title="正式授勳" desc="穿上戰甲，正式成為 武裝漢堡 的一員。" />
        </div>
      </section>

      <section className="py-24 px-6 max-w-4xl mx-auto">
        <div className="border-8 border-black bg-white p-8 md:p-12 shadow-[20px_20px_0_black] relative overflow-hidden">
           <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 font-black rotate-12 text-2xl uppercase">URGENT!</div>
           <h3 className="text-5xl font-black mb-10 underline decoration-red-600 decoration-8 underline-offset-4 text-black">提交你的投名狀</h3>

           {/* UX 優化：表單提交狀態反饋 */}
           {status === 'success' ? (
             <div className="bg-[#FFE600] border-4 border-black p-8 text-center animate-pulse">
               <CheckCircle2 size={64} className="mx-auto mb-4 text-black" />
               <h4 className="text-3xl font-black text-black mb-2">投名狀發射成功！</h4>
               <p className="text-xl font-bold">指揮官已收到您的訊號，將於 48 小時內進行通訊。</p>
             </div>
           ) : (
             <form className="space-y-8" onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <label htmlFor="name" className="font-black text-xl flex items-center gap-2 text-black"><Target size={20} /> 戰友代號 (姓名)</label>
                      <input id="name" name="name" required type="text" value={formData.name} onChange={handleChange} className="w-full border-4 border-black p-4 font-bold text-lg focus:bg-[#FFE600] outline-none shadow-[4px_4px_0_black]" placeholder="例如：肉汁終結者" />
                   </div>
                   <div className="space-y-2">
                      <label htmlFor="phone" className="font-black text-xl flex items-center gap-2 text-black"><Send size={20} /> 通訊頻率 (電話)</label>
                      <input id="phone" name="phone" required type="tel" inputMode="tel" pattern="[0-9\-+ ]{8,}" value={formData.phone} onChange={handleChange} className="w-full border-4 border-black p-4 font-bold text-lg focus:bg-[#FFE600] outline-none shadow-[4px_4px_0_black]" placeholder="09XX-XXX-XXX" />
                   </div>
                </div>
                <div className="space-y-2">
                   <label htmlFor="email" className="font-black text-xl flex items-center gap-2 text-black"><Mail size={20} /> 加密信箱 (Email)</label>
                   <input id="email" name="email" required type="email" value={formData.email} onChange={handleChange} className="w-full border-4 border-black p-4 font-bold text-lg focus:bg-[#FFE600] outline-none shadow-[4px_4px_0_black]" placeholder="rebel@example.com" />
                </div>
                <div className="space-y-2">
                   <label htmlFor="position" className="font-black text-xl text-black">你想投入哪個戰位？</label>
                   <select id="position" name="position" value={formData.position} onChange={handleChange} className="w-full border-4 border-black p-4 font-bold text-lg bg-white focus:bg-[#FFE600] outline-none appearance-none shadow-[4px_4px_0_black]">
                      <option>熱量工程師 (廚師)</option>
                      <option>前線指揮官 (外場)</option>
                      <option>補給執行官 (物流/採購)</option>
                   </select>
                </div>
                <div className="space-y-2">
                   <label htmlFor="message" className="font-black text-xl text-black">為什麼我們要選你？ (展現你的暴力美學)</label>
                   <textarea id="message" name="message" required value={formData.message} onChange={handleChange} className="w-full border-4 border-black p-4 font-bold text-lg h-40 focus:bg-[#FFE600] outline-none shadow-[4px_4px_0_black]" placeholder="你有什麼不為人知的戰技..." />
                </div>
                {status === 'error' && (
                  <div className="bg-red-600 text-white border-4 border-black p-4 font-black text-center">
                    發射失敗！請稍後再試，或直接撥打 02-8888-7777 通訊頻率。
                  </div>
                )}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full bg-black text-white text-4xl font-black py-8 border-4 border-black shadow-[12px_12px_0_red] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all flex items-center justify-center gap-4 group disabled:opacity-60 disabled:cursor-not-allowed"
                >
                   {status === 'submitting' ? '發射中...' : '確認發射投名狀'} <CheckCircle2 className="group-hover:scale-125 transition-transform" />
                </button>
             </form>
           )}
        </div>
      </section>
    </div>
  );
};


// ==========================================
// 3. 主應用程式 (負責全域佈局與導覽)
// ==========================================
const App = () => {
  const [currentView, setCurrentView] = useState('HOME');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState('idle'); // idle | success

  // 統一處理切換頁面的邏輯
  const handleViewChange = (view) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false); // 切換頁面後自動收起手機選單
    window.scrollTo({ top: 0, behavior: 'smooth' }); // 切換頁面時自動平滑滑動到頂部
  };

  // Footer 電子報：UI 做完整、不實際送出（agreed placeholder 行為）
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setNewsletterStatus('success');
    setTimeout(() => setNewsletterStatus('idle'), 3000);
  };

  return (
    <div className="min-h-screen bg-white font-['Noto_Sans_TC'] overflow-x-hidden text-black">
      <div className="fixed inset-0 pointer-events-none opacity-5 z-50" style={{ backgroundImage: 'radial-gradient(#000 20%, transparent 20%)', backgroundSize: '15px 15px' }}></div>

      <div className="fixed top-0 w-full z-50">
        {/* 頂部促銷條 Announcement Bar */}
        <div className="w-full h-8 bg-black text-[#FFE600] flex items-center justify-center px-4 overflow-hidden border-b border-[#FFE600]/30">
          <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-center whitespace-nowrap">
            ⚡ 限時新品 · 熔岩花生核彈重裝上架 · 立即補給體驗 ⚡
          </p>
        </div>
        {/* 主導覽列 */}
        <nav className="w-full h-16 bg-white border-b-4 border-black px-6 flex justify-between items-center shadow-[0_4px_0_black]">
          <div
            onClick={() => handleViewChange('HOME')}
            className="font-['Anton'] text-3xl md:text-4xl lg:text-5xl leading-none tracking-wide text-black hover:rotate-2 transition-transform cursor-pointer uppercase relative z-50"
          >
            ARMED BURGER
          </div>
          <div className="hidden md:flex items-center gap-4 lg:gap-7 font-black text-base lg:text-lg">
            <NavBtn onClick={() => handleViewChange('HOME')} label="基地首頁" icon={<IconBase size={20}/>} active={currentView === 'HOME'} />
            <NavBtn onClick={() => handleViewChange('MENU')} label="武裝清冊" icon={<IconArsenal size={20}/>} active={currentView === 'MENU'} />
            <NavBtn onClick={() => handleViewChange('SOURCES')} label="機密檔案" icon={<IconDossier size={20}/>} active={currentView === 'SOURCES'} />
            <NavBtn onClick={() => handleViewChange('JOIN')} label="加入反抗軍" icon={<IconRebel size={20}/>} active={currentView === 'JOIN'} />
            <a
              href="#footer"
              className="bg-red-600 text-white font-black px-3 lg:px-4 py-1.5 lg:py-2 border-4 border-black shadow-[4px_4px_0_black] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all uppercase text-xs lg:text-sm tracking-wider flex items-center gap-1.5 lg:gap-2"
            >
              <Zap size={14} fill="currentColor" /> 立即補給
            </a>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? '關閉選單' : '開啟選單'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            className="md:hidden border-4 border-black p-1 text-black bg-white shadow-[4px_4px_0_black] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all relative z-50"
          >
            {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </nav>
      </div>

      {/* 手機版全螢幕選單 */}
      <div id="mobile-menu" className={`fixed inset-0 z-40 bg-[#FFE600] transition-transform duration-300 md:hidden flex flex-col items-center justify-center px-6 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
         <div className="absolute inset-0 opacity-10 bg-halftone pointer-events-none"></div>
         <div className="flex flex-col gap-5 w-full max-w-sm relative z-10">
            <MobileNavBtn onClick={() => handleViewChange('HOME')} label="基地首頁" icon={<IconBase size={32}/>} active={currentView === 'HOME'} />
            <MobileNavBtn onClick={() => handleViewChange('MENU')} label="武裝清冊" icon={<IconArsenal size={32}/>} active={currentView === 'MENU'} />
            <MobileNavBtn onClick={() => handleViewChange('SOURCES')} label="機密檔案" icon={<IconDossier size={32}/>} active={currentView === 'SOURCES'} />
            <MobileNavBtn onClick={() => handleViewChange('JOIN')} label="加入反抗軍" icon={<IconRebel size={32}/>} active={currentView === 'JOIN'} />
            <a
              href="#footer"
              onClick={(e) => {
                e.preventDefault();
                setIsMobileMenuOpen(false);
                // 等手機 menu 滑出動畫結束後再捲到 footer，避免視覺混亂
                setTimeout(() => {
                  document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' });
                }, 350);
              }}
              className="mt-2 flex items-center justify-center gap-4 w-full py-6 border-4 border-black text-2xl font-black bg-red-600 text-white shadow-[8px_8px_0_black] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all uppercase tracking-wider"
            >
              <Zap size={28} fill="currentColor" /> 立即補給
            </a>
         </div>
      </div>

      {/* 渲染對應的視圖 */}
      {currentView === 'HOME' && <HomeView setCurrentView={handleViewChange} />}
      {currentView === 'MENU' && <MenuView />}
      {currentView === 'SOURCES' && <SourcesView />}
      {currentView === 'JOIN' && <JoinView />}

      <footer id="footer" className="bg-black text-white pt-24 pb-12 border-t-8 border-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-halftone pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* 主標 */}
          <h2 className="text-7xl md:text-[10rem] font-black leading-none text-[#FFE600] mb-16 italic uppercase tracking-tighter text-center comic-text-shadow-red">HUNGRY YET?</h2>

          {/* 四欄網格 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Col 1: 品牌區 */}
            <div>
              <div className="mb-5">
                <div className="font-['Anton'] text-5xl md:text-6xl tracking-wide text-[#FFE600] uppercase leading-[0.95]">
                  ARMED<br />BURGER
                </div>
              </div>
              <p className="text-sm font-bold text-white/70 mb-5 leading-relaxed">拒絕軟爛。我們販售味覺的暴力美學，絕不向平庸妥協。</p>
              <div className="flex gap-3">
                <SocialInstagram />
                <SocialFacebook />
              </div>
            </div>

            {/* Col 2: 快速導覽 */}
            <div>
              <FooterColTitle>快速導覽 / NAV</FooterColTitle>
              <ul className="space-y-4">
                <li><FooterNavLink onClick={() => handleViewChange('HOME')}>基地首頁</FooterNavLink></li>
                <li><FooterNavLink onClick={() => handleViewChange('MENU')}>武裝清冊</FooterNavLink></li>
                <li><FooterNavLink onClick={() => handleViewChange('SOURCES')}>機密檔案</FooterNavLink></li>
                <li><FooterNavLink onClick={() => handleViewChange('JOIN')}>加入反抗軍</FooterNavLink></li>
              </ul>
            </div>

            {/* Col 3: 戰情資訊 + 假地圖 */}
            <div>
              <FooterColTitle>戰情簡報 / INTEL</FooterColTitle>
              <ul className="space-y-4 text-sm font-bold text-white/80 mb-5">
                <li>
                  <div className="text-[#FFE600] font-black text-xs uppercase tracking-wider mb-1">▸ 基地座標</div>
                  <div>台北市信義區信義路五段 7 號</div>
                </li>
                <li>
                  <div className="text-[#FFE600] font-black text-xs uppercase tracking-wider mb-1">▸ 偵查時段</div>
                  <div>11:00 – 23:00</div>
                </li>
                <li>
                  <div className="text-[#FFE600] font-black text-xs uppercase tracking-wider mb-1">▸ 通訊頻率</div>
                  <div>02-8888-7777</div>
                </li>
              </ul>
              {/* 真實 Google Maps 嵌入（不需 API key 的 classic embed） */}
              <div className="relative aspect-video border-4 border-[#FFE600] overflow-hidden shadow-[4px_4px_0_#FFE600]">
                <iframe
                  src={`https://maps.google.com/maps?q=${encodeURIComponent('台北市信義區信義路五段7號')}&z=16&output=embed`}
                  className="w-full h-full border-0 grayscale-[30%] contrast-[1.1]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="武裝漢堡基地座標地圖"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Col 4: 電子報訂閱 */}
            <div>
              <FooterColTitle>情報網 / INTEL NET</FooterColTitle>
              <p className="text-sm font-bold text-white/70 mb-5 leading-relaxed">搶先接收機密補給行動、新品解禁與快閃情報。</p>
              {newsletterStatus === 'success' ? (
                <div className="bg-[#FFE600] text-black border-4 border-white p-4 font-black text-center text-sm animate-pulse flex items-center justify-center gap-2">
                  <CheckCircle2 size={20} /> 已接入情報網！
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                  <input
                    type="email"
                    required
                    placeholder="rebel@email.com"
                    aria-label="電子郵件"
                    className="w-full border-4 border-white bg-black text-white p-3 font-bold text-sm focus:bg-[#FFE600] focus:text-black focus:border-[#FFE600] outline-none shadow-[4px_4px_0_#FFE600] placeholder:text-white/40 transition-colors"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#FFE600] text-black font-black py-3 border-4 border-white shadow-[4px_4px_0_white] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all uppercase text-sm tracking-wider flex items-center justify-center gap-2"
                  >
                    <Send size={16} /> 接入情報網
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* 版權/法律列 */}
          <div className="mt-4 border-t-4 border-white/20 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 font-black text-[10px] uppercase text-white/50">
            <span>&copy; 2026 武裝漢堡 ARMED BURGER · NO SALADS ALLOWED</span>
            <div className="flex gap-4 items-center">
              <a href="#" className="hover:text-[#FFE600] transition-colors">隱私權政策</a>
              <span className="text-white/20">|</span>
              <a href="#" className="hover:text-[#FFE600] transition-colors">服務條款</a>
              <span className="text-white/20">|</span>
              <a href="#" className="hover:text-[#FFE600] transition-colors">法律聲明</a>
            </div>
            <span>POWERED BY 熊貓原點有限公司</span>
          </div>
        </div>
      </footer>

      {/* 全域基礎樣式 */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Bangers&family=Noto+Sans+TC:wght@700;900&display=swap');
        html { scroll-behavior: smooth; }
        .animate-marquee { animation: marquee 20s linear infinite; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        ::-webkit-scrollbar { width: 12px; }
        ::-webkit-scrollbar-track { background: white; border-left: 4px solid black; }
        ::-webkit-scrollbar-thumb { background: #FFE600; border: 4px solid black; }
        .bg-halftone { background-image: radial-gradient(white 20%, transparent 20%); background-size: 15px 15px; }
        .pop-filter {
            filter: contrast(1.1) saturate(1.4) brightness(1.05);
        }

        /* === 視覺優化：美式漫畫風格，加厚筆畫描邊與立體陰影 === */
        /* paint-order: stroke fill 讓填色蓋在描邊上，避免中文字筆畫內部被 -webkit-text-stroke 吃掉 */
        .comic-text-shadow {
           color: white;
           paint-order: stroke fill;
           -webkit-text-stroke: 6px black;
           text-shadow: 4px 4px 0 #000, 5px 5px 0 #000, 6px 6px 0 #000, 7px 7px 0 #000, 8px 8px 0 #000, 9px 9px 0 #000, 10px 10px 0 #000, 11px 11px 0 #000, 12px 12px 0 #000;
        }
        .comic-text-shadow-red {
           paint-order: stroke fill;
           -webkit-text-stroke: 6px #FF0000;
           text-shadow: 4px 4px 0 #FF0000, 5px 5px 0 #FF0000, 6px 6px 0 #FF0000, 7px 7px 0 #FF0000, 8px 8px 0 #FF0000, 9px 9px 0 #FF0000, 10px 10px 0 #FF0000, 11px 11px 0 #FF0000, 12px 12px 0 #FF0000;
        }
        .comic-text-shadow-blue {
           color: white;
           paint-order: stroke fill;
           -webkit-text-stroke: 6px black;
           text-shadow: 4px 4px 0 #000, 5px 5px 0 #000, 6px 6px 0 #000, 7px 7px 0 #000, 8px 8px 0 #000, 9px 9px 0 #000, 10px 10px 0 #000;
        }
      `}} />
    </div>
  );
};

// ==========================================
// 4. 輔助共用 UI 組件
// ==========================================
const NavBtn = ({ label, icon, onClick, active }) => (
  <button
    onClick={onClick}
    className={`relative flex items-center gap-2 py-1 transition-all font-black ${
      active
        ? 'text-[#0094FF] lg:underline lg:decoration-4 lg:underline-offset-8'
        : 'text-black hover:text-[#0094FF]'
    }`}
  >
    {icon}
    <span className="hidden lg:inline">{label}</span>
    {active && <span className="lg:hidden absolute -bottom-1 left-0 right-0 h-1 bg-[#0094FF]"></span>}
  </button>
);

// 手機版專用的大型選單按鈕
const MobileNavBtn = ({ label, icon, onClick, active }) => (
  <button
    onClick={onClick}
    className={`flex items-center justify-center gap-4 w-full py-6 border-4 border-black text-2xl font-black transition-all ${
      active
        ? 'bg-black text-[#FFE600] shadow-none translate-x-1 translate-y-1'
        : 'bg-white text-black shadow-[8px_8px_0_black] hover:-translate-y-1'
    }`}
  >
    {icon}
    {label}
  </button>
);

const ComicPanel = ({ title, desc, img, color, dark }) => (
  <div className={`border-8 border-black ${color} p-8 shadow-[12px_12px_0_black] hover:-translate-y-2 transition-transform relative group overflow-hidden`}>
    <div className="aspect-video mb-6 border-4 border-black overflow-hidden shadow-[4px_4px_0_black]">
       <img src={img} alt={title} loading="lazy" onError={handleImgError} className="w-full h-full object-cover pop-filter group-hover:scale-110 transition-transform" />
    </div>
    <h3 className={`text-4xl font-black mb-4 ${dark?'text-white':'text-black'}`}>{title}</h3>
    <p className={`text-xl font-bold leading-tight ${dark?'text-white/90':'text-black/80'}`}>{desc}</p>
    <div className="absolute -bottom-2 -right-2 font-black text-6xl italic opacity-5 select-none uppercase text-black">POW!</div>
  </div>
);

const SourceCard = ({ id, title, icon, img, color, tags, children }) => (
  <div className="bg-white border-4 border-black p-8 shadow-[12px_12px_0_black] relative group hover:-translate-y-2 transition-all">
    <div className="absolute top-4 right-4 bg-red-600 text-white px-2 py-0.5 text-[10px] font-black italic -rotate-6">#{id}</div>
    <div className={`flex items-center gap-4 mb-6 ${color}`}>
      {icon}<h3 className="text-4xl font-black italic leading-none">{title}</h3>
    </div>
    <div className="aspect-video bg-gray-100 border-4 border-black mb-6 flex items-center justify-center grayscale group-hover:grayscale-0 group-hover:bg-white transition-all overflow-hidden relative">
      <img src={img} alt={title} loading="lazy" onError={handleImgError} className="w-full h-full object-cover pop-filter" />
      <div className="absolute inset-0 opacity-5 bg-halftone"></div>
    </div>
    <div className="flex flex-wrap gap-2 mb-4">{tags.map(t=><span key={t} className="bg-black text-white text-[10px] font-black px-2 py-0.5 italic">#{t}</span>)}</div>
    <p className="font-bold text-lg leading-snug border-l-4 border-red-600 pl-4 text-black">{children}</p>
  </div>
);

const JobCard = ({ title, eng, desc, skills, color, dark }) => (
  <div className={`border-8 border-black ${color} p-8 shadow-[12px_12px_0_black] hover:rotate-1 transition-transform relative group h-full flex flex-col`}>
    <h3 className={`text-4xl font-black mb-1 ${dark?'text-white':'text-black'}`}>{title}</h3>
    <p className={`text-2xl font-['Bangers'] mb-4 opacity-60 tracking-widest uppercase ${dark?'text-white':'text-black'}`}>{eng}</p>
    <p className={`text-lg font-bold leading-tight mb-8 flex-grow ${dark?'text-white/80':'text-black/80'}`}>{desc}</p>
    <div className={`border-t-4 ${dark ? 'border-white/20' : 'border-black/20'} pt-4`}>
       <p className={`text-[10px] font-black mb-3 uppercase tracking-tighter ${dark ? 'text-[#FFE600]' : 'text-red-600'}`}>必要戰鬥戰技</p>
       <ul className="space-y-2">
         {skills.map((s, idx) => (
           <li key={idx} className={`text-sm font-black flex items-center gap-2 ${dark ? 'text-white' : 'text-black'}`}>
             <Zap size={12} fill="currentColor" className={`shrink-0 ${dark ? 'text-[#FFE600]' : 'text-black'}`} /> {s}
           </li>
         ))}
       </ul>
    </div>
  </div>
);

const BenefitItem = ({ icon, title, desc }) => (
  <div className="border-4 border-white p-6 hover:bg-[#FFE600] hover:text-black transition-all group cursor-default h-full text-center sm:text-left">
    <div className="mb-4 transform group-hover:scale-125 transition-transform inline-block sm:block">{icon}</div>
    <h4 className="text-2xl font-black mb-2 text-white group-hover:text-black">{title}</h4>
    <p className="font-bold opacity-60 text-sm leading-snug text-white group-hover:text-black">{desc}</p>
  </div>
);

const StepBox = ({ num, title, desc }) => (
  <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0_black] flex-1 relative z-10 hover:-translate-y-2 transition-transform w-full md:w-auto">
     <div className="text-4xl font-['Bangers'] text-red-600 mb-2">#{num}</div>
     <h4 className="text-xl font-black mb-2 text-black">{title}</h4>
     <p className="font-bold text-sm opacity-60 text-black">{desc}</p>
  </div>
);

const MenuStat = ({ label, value, color }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-[10px] font-black uppercase text-black"><span>{label}</span><span>{value}%</span></div>
    <div className="h-3 border-2 border-black bg-gray-100 relative overflow-hidden"><div className={`h-full ${color} border-r-2 border-black`} style={{ width: `${Math.min(value, 100)}%` }}></div></div>
  </div>
);

const SpecItem = ({ label, detail }) => (
  <div className="group">
    <div className="flex items-center gap-4 mb-2"><div className="h-6 w-6 bg-[#FFE600] border-2 border-white rotate-45 group-hover:rotate-90 transition-transform"></div><span className="text-2xl font-black text-[#FFE600] tracking-widest italic uppercase">{label}</span></div>
    <p className="text-lg font-bold text-gray-400 pl-10 border-l-2 border-white/20 group-hover:border-[#FFE600] transition-colors leading-snug">{detail}</p>
  </div>
);

// ==========================================
// 5. 客製 SVG 徽章：和全站「粗邊 + 硬陰影 + 黃紅藍」語言一致
// ==========================================
const NavIcon = ({ size = 20, children }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="#000"
    strokeWidth="2.5"
    strokeLinejoin="round"
    strokeLinecap="round"
    className="shrink-0"
  >
    {children}
  </svg>
);

// 基地首頁 — 雷達掃描圈
const IconBase = ({ size }) => (
  <NavIcon size={size}>
    <circle cx="12" cy="12" r="10" fill="#0094FF" />
    <circle cx="12" cy="12" r="6" fill="none" />
    <circle cx="12" cy="12" r="2" fill="#FFE600" stroke="none" />
    <line x1="12" y1="12" x2="19" y2="5" />
  </NavIcon>
);

// 武裝清冊 — 漢堡（上層麵包 + 肉排 + 下層麵包）
const IconArsenal = ({ size }) => (
  <NavIcon size={size}>
    {/* 上層麵包（半圓頂） */}
    <path d="M3 11 Q3 3.5 12 3.5 Q21 3.5 21 11 Z" fill="#FFE600" />
    {/* 芝麻 */}
    <line x1="8" y1="7.5" x2="9.5" y2="7.5" strokeWidth="1.8" />
    <line x1="14.5" y1="7.5" x2="16" y2="7.5" strokeWidth="1.8" />
    {/* 肉排 */}
    <rect x="3" y="11" width="18" height="5" fill="#FF0000" />
    {/* 下層麵包 */}
    <path d="M3 16 L21 16 Q21 20 17 20 L7 20 Q3 20 3 16 Z" fill="#FFE600" />
  </NavIcon>
);

// 機密檔案 — 資料夾 + 紅色印章
const IconDossier = ({ size }) => (
  <NavIcon size={size}>
    <path d="M3 7 L10 7 L12 5 L21 5 L21 20 L3 20 Z" fill="#FFE600" />
    <circle cx="16" cy="13" r="3.5" fill="#FF0000" />
    <line x1="14.2" y1="11.2" x2="17.8" y2="14.8" />
    <line x1="17.8" y1="11.2" x2="14.2" y2="14.8" />
  </NavIcon>
);

// 加入反抗軍 — 五角星臂章
const IconRebel = ({ size }) => (
  <NavIcon size={size}>
    <path d="M12 3 L14.3 9 L20.6 9.3 L15.6 13.5 L17.4 19.6 L12 16 L6.6 19.6 L8.4 13.5 L3.4 9.3 L9.7 9 Z" fill="#FFE600" />
  </NavIcon>
);

// ==========================================
// 6. Footer 輔助元件
// ==========================================

// 社群徽章底座：純 icon 無周圍方框，只有 hover 微互動
const SocialButton = ({ href, aria, children }) => (
  <a
    href={href}
    aria-label={aria}
    target="_blank"
    rel="noreferrer noopener"
    className="block w-12 h-12 hover:-translate-y-1 hover:rotate-3 transition-transform"
  >
    {children}
  </a>
);

// Instagram：黃底圓角方塊 + 紅色鏡頭 + 小閃光點
const SocialInstagram = () => (
  <SocialButton href="#" aria="Instagram">
    <svg viewBox="0 0 24 24" className="w-full h-full block">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" stroke="#000" strokeWidth="2.5" fill="#FFE600" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="4.5" stroke="#000" strokeWidth="2.5" fill="#FF0000" />
      <circle cx="17" cy="7" r="1.3" fill="#000" />
    </svg>
  </SocialButton>
);

// Facebook：藍底圓角方塊 + 白色 f（用 Bangers 字型呼應全站）
const SocialFacebook = () => (
  <SocialButton href="#" aria="Facebook">
    <svg viewBox="0 0 24 24" className="w-full h-full block">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="#000" strokeWidth="2.5" fill="#0094FF" strokeLinejoin="round" />
      <text x="13.5" y="19.5" textAnchor="middle" fontFamily="Bangers, sans-serif" fontSize="22" fontWeight="900" fill="#fff">f</text>
    </svg>
  </SocialButton>
);

// Footer 欄標題
const FooterColTitle = ({ children }) => (
  <h4 className="inline-block bg-[#FFE600] text-black font-black text-sm px-3 py-1 border-2 border-white mb-5 uppercase tracking-wider shadow-[3px_3px_0_white]">
    {children}
  </h4>
);

// Footer 快速導覽項目
const FooterNavLink = ({ onClick, children }) => (
  <button
    onClick={onClick}
    className="font-black text-sm uppercase text-white hover:text-[#FFE600] hover:translate-x-1 inline-block transition-all tracking-wider"
  >
    ▸ {children}
  </button>
);

export default App;
