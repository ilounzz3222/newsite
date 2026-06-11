import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { 
  X, Maximize, Minus, Monitor, Image as ImageIcon, Video, 
  Music, Layers, Command, Instagram, MessageCircle, 
  Send, Briefcase, Play, Pause, SkipForward, SkipBack, 
  Power, User, Volume2, Maximize2, LayoutGrid,
  FileText, MessageSquare, Star, Bell, 
  CloudSun, BatteryMedium, Calendar, Bot, Sparkles, ChevronRight, ChevronLeft
} from 'lucide-react';

// ==========================================
// 1. DATA STRUCTURE
// ==========================================
const generateMockData = (count, prefix, type = 'image') => {
  // لینک‌های واقعی دمو برای تست پلیر
  const videoUrl = "https://www.w3schools.com/html/mov_bbb.mp4"; 
  const audioUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
  
  return Array.from({ length: count }).map((_, i) => ({
    id: `${prefix}-${i}`,
    title: `پروژه ${prefix} ${i + 1}`,
    type: type,
    thumbnail: `https://picsum.photos/seed/${prefix}${i}/400/300`,
    url: type === 'video' ? videoUrl : type === 'audio' ? audioUrl : `https://picsum.photos/seed/${prefix}${i}/1200/800`,
    description: `این بخش برای توضیحات پروژه ${i + 1} در نظر گرفته شده است. شما می‌توانید ابزارهای استفاده شده، چالش‌های پروژه، و دستاوردهای نهایی را در اینجا برای کارفرما شرح دهید تا ارزش کار شما را به بهترین شکل درک کنند.`
  }));
};

const PORTFOLIO_DATA = {
  about: { title: 'درباره من', icon: <User size={32} className="text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]" />, isCustomApp: 'about' },
  ai_images: {
    title: 'تصاویر AI', icon: <ImageIcon size={32} className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]" />,
    tabs: [
      { id: 'categorized', title: 'دسته‌بندی شده', items: generateMockData(10, 'ai-cat') },
      { id: 'identity', title: 'طراحی هویتی', items: generateMockData(15, 'ai-id') },
      { id: 'edits', title: 'ادیت عکس', items: generateMockData(3, 'ai-edit') },
      { id: 'tshirt', title: 'طراحی تیشرت', items: generateMockData(5, 'ai-tshirt') },
    ]
  },
  ai_videos: {
    title: 'ویدیوهای AI', icon: <Video size={32} className="text-purple-400 drop-shadow-[0_0_10px_rgba(192,132,252,0.5)]" />,
    tabs: [
      { id: 'ads_fun', title: 'تبلیغاتی و انیمیشن', items: generateMockData(15, 'vid-ad', 'video') },
      { id: 'logo_motion', title: 'لوگوموشن', items: generateMockData(5, 'vid-logo', 'video') },
    ]
  },
  ai_music: {
    title: 'موسیقی AI', icon: <Music size={32} className="text-pink-400 drop-shadow-[0_0_10px_rgba(244,114,182,0.5)]" />,
    tabs: [
      { id: 'music', title: 'تراک‌های موزیک', items: generateMockData(5, 'mus-gen', 'audio') },
    ]
  },
  adobe: {
    title: 'پروژه‌های ادوبی', icon: <Layers size={32} className="text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]" />,
    tabs: [
      { id: 'ae_pr', title: 'افتر افکت و پریمیر', items: generateMockData(5, 'ad-ae', 'video') },
      { id: 'story', title: 'استوری موشن', items: generateMockData(5, 'ad-story', 'video') },
    ]
  },
  testimonials: { title: 'نظرات مشتریان', icon: <MessageSquare size={32} className="text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" />, isCustomApp: 'testimonials' },
  guide: { title: 'راهنما', icon: <Command size={32} className="text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]" />, isCustomApp: 'guide' }
};

// ==========================================
// 2. MAIN APPLICATION COMPONENTS
// ==========================================
export default function PortfolioOS() {
  const [booting, setBooting] = useState(true);
  const [bootText, setBootText] = useState('');
  const [windows, setWindows] = useState([]);
  
  const zIndexCounter = useRef(100); 
  
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showWelcome, setShowWelcome] = useState(false);

  // AI & Audio Features
  const [isGlobalAudioPlaying, setIsGlobalAudioPlaying] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [aiMessages, setAiMessages] = useState([{ sender: 'bot', text: 'سلام! من دستیار هوشمند هستم. خوشحالم که به پورتفولیوی من سر زدی. چطور می‌تونم راهنماییت کنم؟' }]);

  const cursorRef = useRef(null);
  const chatEndRef = useRef(null);

  // Responsive Check
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // System Clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Boot Sequence
  useEffect(() => {
    const sequence = [
      "در حال بارگذاری هسته سیستم عامل v3.0.0...",
      "اتصال درایوهای مجازی [██████████] ۱۰۰٪",
      "راه‌اندازی ماژول‌های هوش مصنوعی و گرافیک...",
      "بهینه‌سازی رابط کاربری برای دستگاه شما...",
      "به فضای کاری دیجیتال خوش آمدید."
    ];
    let currentLine = 0;
    const interval = setInterval(() => {
      setBootText(prev => prev + sequence[currentLine] + '\n');
      currentLine++;
      if (currentLine >= sequence.length) {
        clearInterval(interval);
        setTimeout(() => {
            setBooting(false);
            setShowWelcome(true);
            setTimeout(() => setShowWelcome(false), 2500); 
        }, 800);
      }
    }, 200);
    return () => clearInterval(interval);
  }, []);

  // Custom Cursor
  useEffect(() => {
    if (isMobile) return;
    const moveCursor = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX - 10}px, ${e.clientY - 10}px, 0)`;
      }
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [isMobile]);

  // Window Management (Strict Single Window Mode with animation delay)
  const openWindow = useCallback((appId) => {
    setStartMenuOpen(false);
    
    // ۱. ابتدا پنجره فعلی بسته می‌شود
    setWindows([]);
    
    // ۲. بعد از یک تاخیر کوتاه، پنجره جدید باز می‌شود
    setTimeout(() => {
        zIndexCounter.current += 1;
        const newZ = zIndexCounter.current;
        const w = isMobile ? window.innerWidth : 850;
        const h = isMobile ? window.innerHeight : 600;
        const centerX = isMobile ? 0 : -Math.max(0, (window.innerWidth - w) / 2);
        const centerY = isMobile ? 0 : Math.max(0, (window.innerHeight - h) / 2);

        setWindows([{ id: appId, data: PORTFOLIO_DATA[appId], x: centerX, y: centerY, zIndex: newZ, isMaximized: isMobile }]);
    }, 100); // 100ms تاخیر برای نمایش افکت بسته شدن
  }, [isMobile]);

  const closeWindow = useCallback((id) => setWindows([]), []); 
  
  const bringToFront = useCallback((id) => {
    zIndexCounter.current += 1;
    setWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: zIndexCounter.current } : w));
  }, []);
  
  const updateWindowPos = useCallback((id, x, y) => setWindows(prev => prev.map(w => w.id === id ? { ...w, x, y } : w)), []);
  
  const toggleMaximize = useCallback((id) => {
    if (isMobile) return;
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w));
  }, [isMobile]);

  // AI Chat Logic
  const handleAskBot = (q, a) => {
    setAiMessages(prev => [...prev, { sender: 'user', text: q }]);
    setTimeout(() => {
      setAiMessages(prev => [...prev, { sender: 'bot', text: a }]);
    }, 600);
  };

  useEffect(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), [aiMessages, aiChatOpen]);

  if (booting) {
    return (
      <div className="h-screen w-full bg-[#050505] text-cyan-500 p-4 md:p-8 flex flex-col justify-center items-center text-sm md:text-xl text-right" dir="rtl">
        <Monitor size={64} className="mb-8 animate-pulse text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
        <div className="max-w-2xl w-full">
            <pre className="whitespace-pre-wrap leading-relaxed font-sans font-bold drop-shadow-md text-cyan-100">{bootText}</pre>
            <span className="animate-ping mt-2 inline-block">_</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full overflow-hidden text-white font-sans relative bg-[#050505]" dir="rtl" onClick={() => setStartMenuOpen(false)}>
      
      {/* High-Res Wallpaper & Ambient Lights with Audio Reactivity */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
          alt="System Wallpaper" 
          className="w-full h-full object-cover opacity-70 mix-blend-lighten pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505]/90 pointer-events-none"></div>
        <div className="absolute inset-0 overflow-hidden pointer-events-none mix-blend-screen transition-all duration-500">
          <div className={`absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/20 blur-[130px] rounded-full transition-all duration-300 ${isGlobalAudioPlaying ? 'animate-[audio-bounce_0.6s_infinite_ease-in-out]' : 'orb-animation'}`}></div>
          <div className={`absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-500/20 blur-[140px] rounded-full transition-all duration-300 ${isGlobalAudioPlaying ? 'animate-[audio-bounce_0.8s_infinite_ease-in-out_reverse]' : 'orb-animation-reverse'}`}></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-30"></div>
        </div>
      </div>

      {/* Custom Cursor */}
      {!isMobile && <div ref={cursorRef} className="fixed top-0 left-0 w-6 h-6 border-[1.5px] border-white/60 rounded-full pointer-events-none z-[99999] mix-blend-difference transition-all duration-75 shadow-[0_0_10px_rgba(255,255,255,0.3)]" style={{willChange: 'transform'}} />}

      {/* Desktop Widgets (Compact Digital Clock) */}
      <div className="absolute top-6 left-6 z-[20] pointer-events-none hidden sm:flex">
        <div className="bg-black/30 backdrop-blur-2xl border-t border-l border-white/10 border-b border-r border-black/30 rounded-3xl p-5 pointer-events-auto shadow-[0_15px_35px_rgba(0,0,0,0.5)] flex items-center gap-6 hover:bg-black/40 transition-colors">
            <div className="flex flex-col gap-3 pl-3 text-gray-300 text-sm">
                <div className="flex items-center gap-2 justify-start" title="دمای هوا">
                    <CloudSun size={18} className="text-yellow-400 drop-shadow-md" /> <span className="font-mono text-xs mt-1">۲۴°C</span>
                </div>
                <div className="flex items-center gap-2 justify-start" title="وضعیت باتری">
                    <BatteryMedium size={18} className="text-green-400 drop-shadow-md" /> <span className="font-mono text-xs mt-1">۸۵٪</span>
                </div>
            </div>
            <div className="border-r border-white/10 pr-6">
               <div className="text-5xl font-mono font-extrabold tracking-tighter text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)] text-left" dir="ltr">
                 {currentTime.toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })}
               </div>
               <div className="text-xs text-cyan-300 mt-2 flex items-center gap-1.5 justify-end font-medium">
                  {currentTime.toLocaleDateString('fa-IR', { weekday: 'long', day: 'numeric', month: 'long' })}
                  <Calendar size={14} />
               </div>
            </div>
        </div>
      </div>

      {/* Desktop Icons - Grid 2x2 */}
      <div className="absolute top-6 right-6 grid grid-cols-2 gap-x-4 gap-y-6 p-2 z-[10]">
        {Object.entries(PORTFOLIO_DATA).map(([id, app]) => (
          <div key={id} className="flex flex-col items-center gap-3 cursor-pointer w-20 md:w-24 group" onClick={() => openWindow(id)}>
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-[1.25rem] bg-white/5 backdrop-blur-xl border border-white/10 border-b-white/5 flex items-center justify-center shadow-[0_8px_30px_rgba(0,0,0,0.2)] group-hover:scale-110 transition-all duration-400 group-hover:bg-white/10 hover:shadow-[0_15px_40px_rgba(0,0,0,0.4)] hover:border-white/20 group-active:scale-95">
              {app.icon}
            </div>
            <span className="text-[10px] md:text-xs text-center font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] px-2 py-0.5 bg-black/20 backdrop-blur-sm rounded-md transition-all group-hover:bg-black/40">
              {app.title}
            </span>
          </div>
        ))}
      </div>

      {/* Render Windows Route */}
      {windows.map(win => {
        const commonProps = { key: win.id, window: win, onClose: () => closeWindow(win.id), onFocus: () => bringToFront(win.id), onMove: updateWindowPos, onMaximize: () => toggleMaximize(win.id), isMobile };
        if (win.data.isCustomApp === 'guide') return <GuideWindow {...commonProps} />;
        if (win.data.isCustomApp === 'about') return <AboutWindow {...commonProps} />;
        if (win.data.isCustomApp === 'testimonials') return <TestimonialsWindow {...commonProps} />;
        return <MediaGridWindow {...commonProps} openMedia={setSelectedMedia} />;
      })}

      {/* AI Assistant Chatbot */}
      <div className="absolute bottom-28 right-4 md:right-8 z-[70] flex flex-col items-end gap-4 pointer-events-none">
        {aiChatOpen && (
          <div className="w-72 sm:w-80 bg-black/60 backdrop-blur-3xl border border-white/10 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.7)] overflow-hidden pointer-events-auto flex flex-col animate-scale-up">
            <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 p-4 flex justify-between items-center border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30">
                    <Bot size={18} className="text-cyan-400"/>
                </div>
                <span className="font-bold text-sm text-white">دستیار هوشمند</span>
              </div>
              <button onClick={() => setAiChatOpen(false)} className="text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 p-1.5 rounded-full transition-colors"><X size={14}/></button>
            </div>
            <div className="h-64 overflow-y-auto p-4 flex flex-col gap-4 custom-scrollbar text-sm bg-gradient-to-b from-transparent to-black/40">
               {aiMessages.map((msg, i) => (
                 <div key={i} className={`max-w-[85%] p-3 rounded-2xl leading-relaxed shadow-md text-sm ${msg.sender === 'bot' ? 'bg-white/5 border border-white/5 text-gray-200 self-start rounded-tr-sm' : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white self-end rounded-tl-sm'}`}>
                   {msg.text}
                 </div>
               ))}
               <div ref={chatEndRef} />
            </div>
            <div className="p-4 bg-black/40 border-t border-white/5 flex flex-col gap-2">
               <span className="text-xs text-gray-400 mb-1 flex items-center gap-1"><Sparkles size={12}/> پرسش‌های آماده:</span>
               <button onClick={() => handleAskBot("هزینه و زمان پروژه‌ها چقدره؟", "هزینه بستگی به حجم کار داره. یه لوگوموشن ممکنه ۳ روزه با قیمت منصفانه انجام شه، اما یه ویدیوی کامل تبلیغاتی زمان بیشتری می‌بره. پیام بده تا دقیق بررسی کنیم!")} className="text-right text-xs bg-white/5 hover:bg-white/10 p-3 rounded-xl border border-white/5 transition-all duration-300 text-gray-300 hover:text-white hover:border-cyan-500/30 flex justify-between items-center group">
                 هزینه و زمان پروژه‌ها چقدره؟ <ChevronLeft size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
               </button>
               <button onClick={() => handleAskBot("از چه ابزارهایی استفاده می‌کنی؟", "برای تصاویر از Midjourney و Stable Diffusion، برای ویدیو از Runway و Pika، و برای تدوین نهایی از Premiere و After Effects استفاده می‌کنم.")} className="text-right text-xs bg-white/5 hover:bg-white/10 p-3 rounded-xl border border-white/5 transition-all duration-300 text-gray-300 hover:text-white hover:border-cyan-500/30 flex justify-between items-center group">
                 از چه ابزارهایی استفاده می‌کنی؟ <ChevronLeft size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
               </button>
            </div>
          </div>
        )}
        <button 
          onClick={() => setAiChatOpen(!aiChatOpen)} 
          className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(6,182,212,0.5)] hover:scale-110 transition-all duration-300 pointer-events-auto border-2 border-white/20 group relative z-50 hover:shadow-[0_0_40px_rgba(6,182,212,0.8)]"
        >
          <Bot size={24} className="text-white drop-shadow-md" />
          <span className="absolute -top-12 bg-black/80 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-lg border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap translate-y-2 group-hover:translate-y-0">از من بپرس!</span>
        </button>
      </div>

      {/* Media Player Modal */}
      {selectedMedia && <OSMediaPlayer media={selectedMedia} onClose={() => setSelectedMedia(null)} onAudioStateChange={setIsGlobalAudioPlaying} />}

      {/* Welcome Popup */}
      {showWelcome && (
        <div className="absolute inset-0 z-[100000] flex items-center justify-center pointer-events-none">
            <div className="bg-black/40 backdrop-blur-3xl border-t border-l border-white/20 border-r border-b border-black/40 px-14 py-10 rounded-[2.5rem] shadow-[0_30px_80px_rgba(0,0,0,0.8)] flex flex-col items-center animate-scale-up text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center mb-6 shadow-[0_10px_30px_rgba(34,211,238,0.4)] border-2 border-white/30">
                    <User size={48} className="text-white drop-shadow-lg" />
                </div>
                <h2 className="text-4xl font-extrabold text-white mb-3 tracking-tight drop-shadow-md">خوش آمدید</h2>
                <p className="text-cyan-300 text-sm font-mono tracking-widest uppercase">ورود به محیط کاربری...</p>
            </div>
        </div>
      )}

      {/* Start Menu */}
      {startMenuOpen && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-6 w-80 bg-black/50 backdrop-blur-3xl border border-white/10 rounded-[2rem] shadow-[0_20px_70px_rgba(0,0,0,0.8)] z-[60] overflow-hidden animate-slide-up" onClick={e => e.stopPropagation()}>
            <div className="p-6 flex items-center gap-4 bg-gradient-to-b from-white/10 to-transparent">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center border-2 border-white/20 shadow-[0_5px_15px_rgba(0,0,0,0.3)]">
                    <User size={30} className="text-white" />
                </div>
                <div><h3 className="font-bold text-lg text-white drop-shadow-md">سلام، مهمان!</h3><p className="text-xs text-cyan-300 font-medium">طراح و توسعه‌دهنده</p></div>
            </div>
            <div className="px-6 pb-2">
               <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-4"></div>
            </div>
            <div className="px-6 pb-4 grid grid-cols-3 gap-3">
                <StartMenuItem icon={<User className="text-emerald-400 drop-shadow-md"/>} label="درباره" onClick={() => openWindow('about')} />
                <StartMenuItem icon={<ImageIcon className="text-cyan-400 drop-shadow-md"/>} label="تصاویر" onClick={() => openWindow('ai_images')} />
                <StartMenuItem icon={<Video className="text-purple-400 drop-shadow-md"/>} label="ویدیو" onClick={() => openWindow('ai_videos')} />
                <StartMenuItem icon={<Music className="text-pink-400 drop-shadow-md"/>} label="موزیک" onClick={() => openWindow('ai_music')} />
                <StartMenuItem icon={<MessageSquare className="text-yellow-400 drop-shadow-md"/>} label="نظرات" onClick={() => openWindow('testimonials')} />
                <StartMenuItem icon={<Command className="text-green-400 drop-shadow-md"/>} label="راهنما" onClick={() => openWindow('guide')} />
            </div>
            <div className="p-5 bg-black/40 flex justify-between items-center border-t border-white/5">
                <button className="flex items-center gap-2 text-xs font-bold text-red-400 hover:bg-red-500/20 hover:text-red-300 py-2.5 px-4 rounded-xl transition-all duration-300" onClick={() => window.location.reload()}><Power size={16} /> ری‌استارت</button>
                <span className="text-xs text-gray-500 font-mono tracking-widest">OS v3.0</span>
            </div>
        </div>
      )}

      {/* Taskbar / Dock */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center p-2.5 bg-black/30 backdrop-blur-3xl border-t border-l border-white/10 border-b border-r border-black/30 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.6)] z-[50] w-[90%] sm:w-auto overflow-x-auto no-scrollbar justify-center">
        <button className={`p-3.5 rounded-2xl transition-all duration-300 shrink-0 group ${startMenuOpen ? 'bg-cyan-500/20 text-cyan-300 shadow-[inset_0_0_20px_rgba(6,182,212,0.2)] border border-cyan-500/30' : 'hover:bg-white/10 text-white border border-transparent'}`} onClick={(e) => { e.stopPropagation(); setStartMenuOpen(!startMenuOpen); }}>
           <LayoutGrid size={24} className={startMenuOpen ? '' : 'group-hover:scale-110 transition-transform'} />
        </button>
        <div className="w-px h-10 bg-white/10 mx-3 shrink-0"></div>
        <DockIcon icon={<Briefcase size={22}/>} label="Karlancer" href="#" color="hover:text-blue-400 text-gray-300" />
        <DockIcon icon={<Send size={22}/>} label="Telegram" href="#" color="hover:text-blue-400 text-gray-300" />
        <DockIcon icon={<Instagram size={22}/>} label="Instagram" href="#" color="hover:text-pink-500 text-gray-300" />
        <DockIcon icon={<MessageCircle size={22}/>} label="WhatsApp" href="#" color="hover:text-green-400 text-gray-300" />
      </div>
    </div>
  );
}

// ==========================================
// CUSTOM APPS (Windows)
// ==========================================

/* 1. About & Briefs App */
const AboutWindow = ({ window, onClose, onFocus, onMove, onMaximize, isMobile }) => {
    return (
        <WindowFrame window={window} onClose={onClose} onFocus={onFocus} onMove={onMove} onMaximize={onMaximize} isMobile={isMobile}>
            <div className="flex flex-col md:flex-row h-full overflow-y-auto custom-scrollbar bg-[#050505]/80 p-6 md:p-10 gap-10">
                <div className="w-full md:w-1/3 flex flex-col items-center text-center gap-5">
                    <div className="w-36 h-36 rounded-full bg-gradient-to-br from-emerald-400 via-cyan-500 to-blue-600 p-1 shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                        <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center overflow-hidden border-2 border-black">
                            <User size={64} className="text-gray-400" />
                        </div>
                    </div>
                    <div>
                        <h2 className="text-3xl font-extrabold text-white mb-1">طراح و توسعه‌دهنده</h2>
                        <p className="text-emerald-400 text-sm font-medium tracking-wide">متخصص هوش مصنوعی و گرافیک</p>
                    </div>
                    <div className="w-full space-y-5 mt-4 bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-white/5 text-right shadow-inner">
                        <h3 className="font-bold border-b border-white/10 pb-3 mb-4 text-sm text-gray-200">مهارت‌های اصلی</h3>
                        <SkillBar label="AI Generation (Midjourney/SD)" percent={95} color="bg-emerald-400" />
                        <SkillBar label="Video/Animation (Runway/AE)" percent={90} color="bg-cyan-400" />
                        <SkillBar label="UI/UX & Web Dev" percent={80} color="bg-blue-400" />
                    </div>
                </div>
                <div className="w-full md:w-2/3 text-right flex flex-col gap-8">
                    <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/5 shadow-lg">
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-3 text-white"><FileText size={24} className="text-emerald-400"/> بریف کاری من</h3>
                        <p className="text-gray-300 text-sm leading-loose text-justify">
                            سلام! من یک هنرمند دیجیتال هستم که عاشق ترکیب هنر و تکنولوژی‌ام. با بیش از چندین سال سابقه کار حرفه‌ای با نرم‌افزارهای ادوبی و تسلط عمیق بر ابزارهای هوش مصنوعی، قادر به خلق تصاویری هستم که مرزهای واقعیت را جابجا می‌کنند. هدف من در هر پروژه، ارائه بالاترین کیفیت، خلاقانه‌ترین راهکار و تجربه‌ای بی‌نظیر برای کارفرماست.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-5 flex items-center gap-3 text-white"><Briefcase size={22} className="text-cyan-400"/> پروژه‌های شاخص</h3>
                        <div className="space-y-4">
                            <BriefCard title="کمپین تبلیغاتی برند X" desc="تولید صفر تا صد ویدیوهای تبلیغاتی با هوش مصنوعی و تدوین با افتر افکت." tag="ویدیو مارکتینگ" color="cyan" />
                            <BriefCard title="طراحی هویت بصری استارتاپ Y" desc="خلق لوگو، پالت رنگی و متریال‌های برندینگ با استفاده از Midjourney و Illustrator." tag="برندینگ" color="emerald" />
                            <BriefCard title="مجموعه تیشرت‌های سایبرپانک" desc="طراحی 50 پترن و طرح اختصاصی تیشرت برای فروشگاه اینترنتی Z." tag="طراحی محصول" color="blue" />
                        </div>
                    </div>
                </div>
            </div>
        </WindowFrame>
    );
};

/* 2. Testimonials App */
const TestimonialsWindow = ({ window, onClose, onFocus, onMove, onMaximize, isMobile }) => {
    const reviews = [
        { name: "علی رضایی", role: "کارفرما - کارلانسر", text: "بسیار حرفه‌ای و خوش‌قول. کیفیت ویدیوهای تولید شده با هوش مصنوعی فراتر از انتظار ما بود. قطعاً باز هم همکاری خواهیم کرد.", rating: 5 },
        { name: "سارا محمدی", role: "مدیر مارکتینگ", text: "طراحی لوگوموشن ما رو توی کمترین زمان و با بالاترین کیفیت انجام دادن. خلاقیتشون تو استفاده از ابزارها بی‌نظیره.", rating: 5 },
        { name: "شرکت آوا پرداز", role: "آژانس تبلیغاتی", text: "ما برای ادیت عکس‌های کمپینمون با ایشون کار کردیم. تسلط به فتوشاپ و هوش مصنوعی باعث شد خروجی نهایی بی‌نقص بشه.", rating: 4 },
        { name: "محمد کریمی", role: "مدیر فروشگاه لباس", text: "طرح‌های تیشرتی که برامون زدن به شدت پرفروش شد. درک درستی از ترندهای روز دارن.", rating: 5 },
    ];
    return (
        <WindowFrame window={window} onClose={onClose} onFocus={onFocus} onMove={onMove} onMaximize={onMaximize} isMobile={isMobile}>
            <div className="h-full overflow-y-auto custom-scrollbar p-8 bg-[#050505]/80">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-extrabold text-white mb-3">نظرات کارفرمایان</h2>
                    <p className="text-gray-400 font-medium">باعث افتخار من است که توانسته‌ام رضایت مشتریانم را جلب کنم.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {reviews.map((r, i) => (
                        <div key={i} className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:-translate-y-1 group">
                            <div className="flex justify-between items-start mb-4">
                                <div><h4 className="font-bold text-white text-lg">{r.name}</h4><span className="text-xs text-yellow-400 font-medium">{r.role}</span></div>
                                <div className="flex gap-1 bg-black/30 px-2 py-1 rounded-full">{Array.from({length: 5}).map((_,j) => <Star key={j} size={12} className={j < r.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-600"} />)}</div>
                            </div>
                            <p className="text-sm text-gray-300 leading-relaxed text-right opacity-80 group-hover:opacity-100 transition-opacity">"{r.text}"</p>
                        </div>
                    ))}
                </div>
            </div>
        </WindowFrame>
    );
};

/* 3. Guide/Terminal App */
const GuideWindow = ({ window, onClose, onFocus, onMove, onMaximize, isMobile }) => {
    const [history, setHistory] = useState([
        { type: 'system', text: '=========================================' },
        { type: 'system', text: ' OS Guide Terminal v3.0 - AI Portfolio' },
        { type: 'system', text: '=========================================' },
        { type: 'system', text: ' به بخش راهنمای سیستم خوش آمدید.' },
        { type: 'system', text: ' 1. برای دیدن لیست دستورات، کلمه "help" را تایپ کنید و Enter بزنید.' },
        { type: 'system', text: ' 2. دستورات موجود: about, skills, contact, clear' },
        { type: 'system', text: '-----------------------------------------' }
    ]);
    const [input, setInput] = useState('');
    const endRef = useRef(null);

    useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [history]);

    const handleCommand = (e) => {
        if (e.key === 'Enter' && input.trim()) {
            const cmd = input.trim().toLowerCase();
            const newHistory = [...history, { type: 'user', text: `> ${cmd}` }];
            setTimeout(() => {
                let response = '';
                switch(cmd) {
                    case 'help': response = 'دستورات مجاز:\n- about : بیوگرافی کوتاه\n- skills : لیست مهارت‌ها\n- contact : راه‌های ارتباطی\n- clear : پاک کردن صفحه'; break;
                    case 'clear': setHistory([]); setInput(''); return;
                    case 'about': response = 'من یک هنرمند دیجیتال هستم که مرزهای بین هنر و کد را با هوش مصنوعی ترکیب می‌کنم.'; break;
                    case 'skills': response = 'AI Generation [██████████]\nVideo Editing [█████████░]\nUI/UX Design  [███████░░░]'; break;
                    case 'contact': response = 'Telegram: @YourID\nKarlancer: karlancer.com/profile'; break;
                    default: response = `خطا: دستور '${cmd}' یافت نشد. برای راهنما help را تایپ کنید.`;
                }
                setHistory(prev => [...prev, ...response.split('\n').map(t => ({ type: 'system', text: t }))]);
            }, 300);
            setHistory(newHistory);
            setInput('');
        }
    };

    return (
        <WindowFrame window={window} onClose={onClose} onFocus={onFocus} onMove={onMove} onMaximize={onMaximize} isMobile={isMobile} overrideStyle={{width: '650px', height: '450px'}}>
            <div className="flex-1 p-6 overflow-y-auto font-mono text-sm text-green-400 bg-[#020202] custom-scrollbar rounded-b-3xl" dir="ltr" onPointerDown={onFocus}>
                {history.map((line, i) => (
                    <div key={i} className={`mb-1.5 ${line.type === 'user' ? 'text-white font-bold' : 'text-green-400 opacity-90'}`}>{line.text}</div>
                ))}
                <div className="flex items-center gap-3 mt-4">
                    <span className="text-green-500 font-bold">guest@guide:~$</span>
                    <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleCommand} className="flex-1 bg-transparent outline-none text-white font-mono text-base caret-white" autoFocus spellCheck="false" />
                </div>
                <div ref={endRef} />
            </div>
        </WindowFrame>
    );
};

/* 4. Media Grid App */
const MediaGridWindow = ({ window, onClose, onFocus, onMove, onMaximize, openMedia, isMobile }) => {
    const [activeTab, setActiveTab] = useState(window.data.tabs[0].id);
    const currentTab = useMemo(() => window.data.tabs.find(t => t.id === activeTab), [window.data.tabs, activeTab]);

    return (
        <WindowFrame window={window} onClose={onClose} onFocus={onFocus} onMove={onMove} onMaximize={onMaximize} isMobile={isMobile}>
            <div className="flex-1 flex flex-col md:flex-row h-full overflow-hidden relative bg-[#050505]/60">
                {/* Sidebar Tabs */}
                <div className="w-full md:w-64 bg-black/40 border-l border-white/5 flex flex-row md:flex-col p-4 gap-3 overflow-x-auto overflow-y-hidden md:overflow-y-auto no-scrollbar shrink-0 backdrop-blur-md">
                {window.data.tabs.map(tab => (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`px-5 py-3.5 rounded-2xl text-right text-sm font-bold transition-all whitespace-nowrap md:whitespace-normal flex justify-between items-center group ${activeTab === tab.id ? 'bg-white/10 text-white shadow-[0_4px_15px_rgba(0,0,0,0.5)] border border-white/10' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200 border border-transparent'}`}>
                        <span>{tab.title}</span>
                        <span className={`text-[10px] px-2.5 py-1 rounded-full font-mono ${activeTab === tab.id ? 'bg-cyan-500/80 text-white' : 'bg-white/10 group-hover:bg-white/20'}`}>{tab.items.length}</span>
                    </button>
                ))}
                </div>
                {/* Media Grid */}
                <div className="flex-1 p-6 md:p-8 overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                    {currentTab?.items.map(item => (
                    <div key={item.id} className="group relative aspect-video bg-black/80 rounded-[1.5rem] overflow-hidden border border-white/10 cursor-pointer hover:border-cyan-500/50 transition-all duration-500 shadow-lg hover:shadow-[0_15px_40px_rgba(0,0,0,0.6)] hover:-translate-y-1" onClick={() => openMedia({ ...item, contextList: currentTab.items })}>
                        <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out" loading="lazy" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent flex items-end p-5 opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 ease-out">
                                <h4 className="text-white font-extrabold text-sm mb-1">{item.title}</h4>
                                <span className="text-[10px] text-cyan-400 font-mono uppercase tracking-widest">{item.type}</span>
                            </div>
                        </div>
                        {item.type !== 'image' && (
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-black/40 backdrop-blur-xl rounded-full border border-white/20 flex items-center justify-center opacity-90 group-hover:scale-125 group-hover:bg-cyan-500/90 group-hover:border-transparent transition-all duration-500">
                            {item.type === 'video' ? <Play size={20} className="ml-1 text-white" /> : <Music size={20} className="text-white" />}
                        </div>
                        )}
                    </div>
                    ))}
                </div>
                </div>
            </div>
        </WindowFrame>
    );
};

// ==========================================
// 3. REUSABLE WINDOW FRAME
// ==========================================
const WindowFrame = ({ window, onClose, onFocus, onMove, onMaximize, isMobile, children, overrideStyle }) => {
    const [isDragging, setIsDragging] = useState(false);
    const dragRef = useRef({ startX: 0, startY: 0, initialX: 0, initialY: 0 });

    const handlePointerDown = (e) => {
        if (isMobile || window.isMaximized) return;
        setIsDragging(true); onFocus();
        dragRef.current = { startX: e.clientX, startY: e.clientY, initialX: window.x, initialY: window.y };
        e.target.setPointerCapture(e.pointerId);
    };
    const handlePointerMove = (e) => {
        if (!isDragging) return;
        onMove(dragRef.current.initialX + (e.clientX - dragRef.current.startX), dragRef.current.initialY + (e.clientY - dragRef.current.startY));
    };
    const handlePointerUp = (e) => { setIsDragging(false); e.target.releasePointerCapture(e.pointerId); };

    const style = window.isMaximized || isMobile ? {
        top: 0, left: 0, right: 0, bottom: isMobile ? '5.5rem' : 0, width: '100%', height: isMobile ? 'calc(100vh - 5.5rem)' : '100vh', borderRadius: 0, zIndex: window.zIndex
    } : {
        top: 0, right: 0, transform: `translate(${window.x}px, ${window.y}px)`, width: '900px', height: '650px', maxWidth: '100vw', zIndex: window.zIndex, ...overrideStyle
    };

    return (
        <div className={`absolute flex flex-col bg-black/40 backdrop-blur-3xl border-t border-l border-white/20 border-b border-r border-black/50 shadow-[0_30px_80px_rgba(0,0,0,0.8)] overflow-hidden transition-shadow ${isDragging ? 'shadow-[0_40px_100px_rgba(6,182,212,0.2)]' : ''} ${window.isMaximized || isMobile ? 'transition-all duration-400 ease-out' : 'rounded-[2rem]'}`} style={style} onPointerDown={onFocus} dir="rtl">
            {/* هدر پنجره راست‌چین: دکمه‌ها در سمت راست و عنوان در سمت چپ (جایگذاری مطلق برای دقت بالا) */}
            <div className="h-14 relative bg-gradient-to-r from-white/10 via-white/5 to-transparent border-b border-white/10 flex items-center px-5 cursor-grab select-none shrink-0" onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp}>
                
                {/* بخش راست: دکمه‌های کنترل */}
                <div className="absolute right-5 flex items-center gap-3" onPointerDown={e => e.stopPropagation()} dir="ltr">
                    <button onClick={onClose} className="w-4 h-4 rounded-full bg-red-500/90 hover:bg-red-400 flex items-center justify-center group transition-colors shadow-[0_0_10px_rgba(239,68,68,0.5)]"><X size={10} className="text-red-950 opacity-0 group-hover:opacity-100" /></button>
                    <button onClick={onMaximize} className="text-gray-400 hover:text-white hidden md:flex items-center justify-center w-6 h-6 bg-white/5 hover:bg-white/10 rounded-full transition-colors">{window.isMaximized ? <Minus size={12} /> : <Maximize size={12} />}</button>
                </div>

                {/* بخش چپ: عنوان و آیکون */}
                <div className="absolute left-5 flex items-center gap-3">
                    <span className="font-extrabold text-sm tracking-wide text-white drop-shadow-md">{window.data.title}</span>
                    {window.data.icon}
                </div>

            </div>
            <div className="flex-1 overflow-hidden relative">
                {children}
            </div>
        </div>
    );
};

// ==========================================
// 4. MINI COMPONENTS & HELPERS
// ==========================================

const SkillBar = ({ label, percent, color }) => (
    <div className="mb-4">
        <div className="flex justify-between text-xs mb-1.5 text-gray-300 font-medium"><span>{label}</span><span className="font-mono">{percent}%</span></div>
        <div className="h-2 bg-black/40 rounded-full overflow-hidden shadow-inner border border-white/5"><div className={`h-full ${color} shadow-[0_0_10px_currentColor]`} style={{width: `${percent}%`}}></div></div>
    </div>
);

const BriefCard = ({ title, desc, tag, color }) => {
    const colorMap = { cyan: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30', emerald: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30', blue: 'bg-blue-500/20 text-blue-300 border-blue-500/30' };
    return (
    <div className="bg-black/20 border border-white/5 p-5 rounded-2xl hover:bg-white/5 transition-colors group">
        <div className="flex justify-between items-center mb-3">
            <h4 className="font-bold text-white text-sm group-hover:text-cyan-300 transition-colors">{title}</h4>
            <span className={`text-[10px] px-2.5 py-1 rounded-full border font-bold tracking-wide ${colorMap[color]}`}>{tag}</span>
        </div>
        <p className="text-xs text-gray-400 leading-relaxed text-justify opacity-80 group-hover:opacity-100">{desc}</p>
    </div>
)};

const StartMenuItem = ({ icon, label, onClick }) => (
    <button className="flex flex-col items-center justify-center gap-3 p-4 rounded-2xl hover:bg-white/10 transition-all duration-300 border border-transparent hover:border-white/10 hover:shadow-[0_10px_20px_rgba(0,0,0,0.3)] hover:-translate-y-1 group" onClick={onClick}>
        <div className="group-hover:scale-110 transition-transform">{icon}</div><span className="text-xs font-bold text-gray-200">{label}</span>
    </button>
);

const DockIcon = ({ icon, label, href, color }) => (
  <a href={href} className={`group relative p-3 md:p-3.5 rounded-2xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 ${color}`} target="_blank" rel="noopener noreferrer">
    {icon}
    <span className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black/90 backdrop-blur-xl text-white text-[10px] md:text-xs px-3 py-1.5 rounded-lg border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap shadow-xl font-bold">{label}</span>
    <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
  </a>
);

// ==========================================
// 5. OS MEDIA PLAYER (Unified for Image, Video, Audio)
// ==========================================
const OSMediaPlayer = ({ media, onClose, onAudioStateChange }) => {
    const [currentMedia, setCurrentMedia] = useState(media);
    const [isPlaying, setIsPlaying] = useState(true);
    const [progress, setProgress] = useState(0);
    const [volume, setVolume] = useState(75);
    const [durationStr, setDurationStr] = useState('00:00');
    const [currentStr, setCurrentStr] = useState('00:00');
    
    const mediaRef = useRef(null);

    const currentIndex = currentMedia.contextList?.findIndex(i => i.id === currentMedia.id) ?? -1;
    const hasNext = currentIndex !== -1 && currentIndex < currentMedia.contextList.length - 1;
    const hasPrev = currentIndex > 0;

    const goNext = (e) => {
        e?.stopPropagation();
        if (hasNext) { setCurrentMedia({ ...currentMedia.contextList[currentIndex + 1], contextList: currentMedia.contextList }); setProgress(0); setIsPlaying(true); }
    };

    const goPrev = (e) => {
        e?.stopPropagation();
        if (hasPrev) { setCurrentMedia({ ...currentMedia.contextList[currentIndex - 1], contextList: currentMedia.contextList }); setProgress(0); setIsPlaying(true); }
    };

    const formatTime = (time) => {
        if (!time || isNaN(time)) return '00:00';
        const mins = Math.floor(time / 60);
        const secs = Math.floor(time % 60);
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    // اعمال ویژگی‌های صوتی روی پلیر واقعی
    useEffect(() => {
        if (mediaRef.current) {
            mediaRef.current.volume = volume / 100;
            if (isPlaying) {
                mediaRef.current.play().catch(() => console.log('Auto-play prevented by browser.'));
            } else {
                mediaRef.current.pause();
            }
        }
        
        if (onAudioStateChange && currentMedia.type !== 'image') {
            onAudioStateChange(isPlaying);
        }
        return () => onAudioStateChange && onAudioStateChange(false);
    }, [isPlaying, currentMedia.id, volume, onAudioStateChange]);

    const handleTimeUpdate = () => {
        if (mediaRef.current) {
            const current = mediaRef.current.currentTime;
            const duration = mediaRef.current.duration || 0;
            if (duration > 0) {
                setProgress((current / duration) * 100);
                setCurrentStr(formatTime(current));
            }
        }
    };

    const handleLoadedMetadata = () => {
        if (mediaRef.current) {
            setDurationStr(formatTime(mediaRef.current.duration));
        }
    };

    const handleSeek = (e) => {
        const newProgress = Number(e.target.value);
        setProgress(newProgress);
        if (mediaRef.current && mediaRef.current.duration) {
            mediaRef.current.currentTime = (newProgress / 100) * mediaRef.current.duration;
        }
    };

    const isImage = currentMedia.type === 'image';

    return (
        <div className="fixed inset-0 z-[10000] bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8 animate-fade-in flex-col" onClick={onClose} dir="rtl">
            <div className={`w-full max-w-5xl bg-[#050505] rounded-[2rem] overflow-hidden border border-white/20 shadow-[0_40px_100px_rgba(0,0,0,0.9)] flex flex-col animate-scale-up`} style={{ maxHeight: '95vh' }} onClick={e => e.stopPropagation()}>
                
                {/* Header مدیا پلیر */}
                <div className="h-14 shrink-0 bg-gradient-to-b from-white/10 to-transparent border-b border-white/10 flex items-center justify-between px-6">
                    <div className="flex items-center gap-3">
                        {isImage ? <ImageIcon size={20} className="text-cyan-400" /> : currentMedia.type === 'video' ? <Video size={20} className="text-purple-400" /> : <Music size={20} className="text-pink-400" />}
                        <span className="text-sm font-sans text-white font-bold tracking-wide">نمایشگر هوشمند</span>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-red-400 transition-colors bg-white/5 hover:bg-white/10 p-2 rounded-full"><X size={18} /></button>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 relative bg-black flex items-center justify-center overflow-hidden min-h-[30vh]">
                    
                    {/* فلش‌های ناوبری روی تصاویر (چون سایت راست‌چین است دکمه بعدی در چپ و قبلی در راست قرار می‌گیرد) */}
                    {hasPrev && <button onClick={goPrev} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-[500] bg-black/60 backdrop-blur-md hover:bg-white/20 text-white p-3 md:p-4 rounded-full transition-all duration-300 hover:scale-110 border border-white/10 shadow-[0_0_15px_rgba(0,0,0,0.5)]"><ChevronRight size={32}/></button>}
                    {hasNext && <button onClick={goNext} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-[500] bg-black/60 backdrop-blur-md hover:bg-white/20 text-white p-3 md:p-4 rounded-full transition-all duration-300 hover:scale-110 border border-white/10 shadow-[0_0_15px_rgba(0,0,0,0.5)]"><ChevronLeft size={32}/></button>}

                    {isImage ? (
                        <img src={currentMedia.url || currentMedia.thumbnail} alt={currentMedia.title} className="w-full h-full object-contain bg-black/50 p-2" />
                    ) : currentMedia.type === 'video' ? (
                        <>
                            <video 
                                ref={mediaRef}
                                src={currentMedia.url} 
                                className="w-full h-full object-contain bg-black" 
                                onTimeUpdate={handleTimeUpdate}
                                onLoadedMetadata={handleLoadedMetadata}
                                onEnded={() => setIsPlaying(false)}
                                onClick={() => setIsPlaying(!isPlaying)}
                            />
                            {!isPlaying && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm pointer-events-none">
                                    <button className="w-24 h-24 bg-purple-600/90 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(168,85,247,0.7)] border-2 border-white/20"><Play size={40} className="text-white ml-2" /></button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-[#0a0a0a] to-black gap-10 md:gap-16 p-8 w-full">
                            <audio ref={mediaRef} src={currentMedia.url} onTimeUpdate={handleTimeUpdate} onLoadedMetadata={handleLoadedMetadata} onEnded={() => setIsPlaying(false)} />
                            <div className={`w-40 h-40 md:w-56 md:h-56 rounded-full bg-zinc-900 border-[6px] border-zinc-800 shadow-[0_0_50px_rgba(236,72,153,0.4)] flex items-center justify-center relative overflow-hidden shrink-0 ${isPlaying ? 'animate-spin-slow' : ''}`}>
                                <div className="absolute inset-0 bg-[repeating-radial-gradient(#18181b_0px,#18181b_2px,#27272a_3px,#27272a_4px)] opacity-60"></div>
                                <div className="w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full z-10 flex items-center justify-center border-4 border-zinc-950 shadow-inner"><div className="w-4 h-4 bg-zinc-950 rounded-full"></div></div>
                            </div>
                            <div className="flex flex-col justify-center gap-6 text-center md:text-right">
                                <div><h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3 drop-shadow-md">{currentMedia.title}</h2><p className="text-pink-400 text-sm font-medium tracking-wide">تولید شده توسط هوش مصنوعی</p></div>
                                <div className="flex items-end justify-center md:justify-start gap-1.5 h-16 md:h-20 mt-4">
                                    {Array.from({length: 12}).map((_, i) => (
                                        <div key={i} className="w-2.5 md:w-full max-w-[10px] bg-gradient-to-t from-pink-600 to-pink-400 rounded-t-md opacity-90" style={{ height: isPlaying ? `${Math.max(15, Math.random() * 100)}%` : '15%', transition: 'height 0.15s ease' }}></div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* نوار کنترل اختصاصی (فقط برای ویدیو و موزیک) */}
                {!isImage && (
                    <div className="bg-[#050505] p-5 border-t border-white/10 shrink-0">
                        <div className="flex items-center gap-4 mb-4" dir="ltr">
                            <span className="text-xs text-gray-400 font-mono w-12 text-center font-bold">{currentStr}</span>
                            
                            {/* نوار پیشرفت واقعی (تایم‌لاین) */}
                            <div className="flex-1 relative h-4 flex items-center group cursor-pointer z-10">
                                <div className="absolute w-full h-1.5 bg-white/10 rounded-full pointer-events-none"></div>
                                <div className={`absolute h-1.5 rounded-full pointer-events-none shadow-[0_0_10px_currentColor] ${currentMedia.type === 'video' ? 'bg-gradient-to-r from-purple-600 to-purple-400' : 'bg-gradient-to-r from-pink-600 to-pink-400'}`} style={{width: `${progress}%`}}></div>
                                <div className="absolute h-4 w-4 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)] pointer-events-none transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity" style={{left: `${progress}%`}}></div>
                                <input type="range" min="0" max="100" step="0.1" value={progress || 0} onChange={handleSeek} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" />
                            </div>

                            <span className="text-xs text-gray-400 font-mono w-12 text-center font-bold">{durationStr}</span>
                        </div>
                        <div className="flex items-center justify-between px-4" dir="ltr">
                            <div className="flex gap-4 items-center w-1/3">
                                <Volume2 size={20} className="text-gray-400" />
                                {/* نوار ولوم واقعی */}
                                <div className="relative w-24 h-4 hidden sm:flex items-center group cursor-pointer z-10">
                                    <div className="absolute w-full h-1.5 bg-white/10 rounded-full pointer-events-none"></div>
                                    <div className="absolute h-1.5 bg-white rounded-full pointer-events-none" style={{ width: `${volume}%` }}></div>
                                    <div className="absolute h-3 w-3 bg-white rounded-full shadow-md pointer-events-none transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity" style={{ left: `${volume}%` }}></div>
                                    <input type="range" min="0" max="100" value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" />
                                </div>
                            </div>
                            <div className="flex gap-6 md:gap-8 items-center justify-center w-1/3">
                                <SkipBack size={24} className={`cursor-pointer transition-colors hidden sm:block ${hasPrev ? 'text-white hover:text-cyan-400' : 'text-gray-600'}`} onClick={goPrev} />
                                <button onClick={() => setIsPlaying(!isPlaying)} className={`w-14 h-14 rounded-full flex items-center justify-center hover:scale-105 transition-all duration-300 border border-white/10 ${currentMedia.type === 'video' ? 'bg-purple-600 shadow-[0_0_20px_rgba(147,51,234,0.5)] hover:shadow-[0_0_30px_rgba(147,51,234,0.8)]' : 'bg-pink-600 shadow-[0_0_20px_rgba(219,39,119,0.5)] hover:shadow-[0_0_30px_rgba(219,39,119,0.8)]'}`}>
                                    {isPlaying ? <Pause size={26} className="text-white" /> : <Play size={26} className="text-white ml-1.5" />}
                                </button>
                                <SkipForward size={24} className={`cursor-pointer transition-colors hidden sm:block ${hasNext ? 'text-white hover:text-cyan-400' : 'text-gray-600'}`} onClick={goNext} />
                            </div>
                            <div className="flex gap-5 justify-end w-1/3">
                                <Maximize2 size={20} className="text-gray-400 cursor-pointer hover:text-white transition-colors" />
                            </div>
                        </div>
                    </div>
                )}
                
                {/* توضیحات و بریف پروژه */}
                <div className="bg-[#0a0a0a] px-6 md:px-8 py-5 border-t border-white/5 shrink-0 text-right z-10 w-full">
                    <h4 className="text-white font-bold mb-3 text-sm md:text-base flex items-center gap-2">
                        <FileText size={18} className="text-cyan-400" /> بریف و توضیحات پروژه
                    </h4>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 shadow-inner">
                        <p className="text-sm text-gray-300 leading-relaxed max-h-24 md:max-h-32 overflow-y-auto custom-scrollbar whitespace-pre-wrap pl-2">
                            {currentMedia.description}
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

const injectStyles = () => {
  if (typeof document !== 'undefined') {
    const style = document.createElement('style');
    style.innerHTML = `
      .custom-scrollbar::-webkit-scrollbar { width: 8px; height: 8px; }
      .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
      .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 10px; border: 2px solid transparent; background-clip: padding-box; }
      .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(6, 182, 212, 0.5); border: 2px solid transparent; background-clip: padding-box; }
      .no-scrollbar::-webkit-scrollbar { display: none; }
      .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      @keyframes orb-float { 0% { transform: translateY(0) scale(1); } 50% { transform: translateY(-30px) scale(1.05); } 100% { transform: translateY(0) scale(1); } }
      .orb-animation { animation: orb-float 12s infinite ease-in-out; }
      .orb-animation-reverse { animation: orb-float 15s infinite ease-in-out reverse; }
      @keyframes audio-bounce { 0%, 100% { transform: scale(1) translateY(0); filter: brightness(1); } 50% { transform: scale(1.15) translateY(-15px); filter: brightness(1.3); } }
      @keyframes spin-slow { 100% { transform: rotate(360deg); } }
      .animate-spin-slow { animation: spin-slow 5s linear infinite; }
      @keyframes scale-up { 0% { transform: scale(0.95); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
      .animate-scale-up { animation: scale-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      @keyframes slide-up { 0% { transform: translateY(20px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
      .animate-slide-up { animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      @keyframes slide-left { 0% { transform: translateX(50px); opacity: 0; } 100% { transform: translateX(0); opacity: 1; } }
      .animate-slide-left { animation: slide-left 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      @keyframes fade-in { 0% { opacity: 0; } 100% { opacity: 1; } }
      .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
    `;
    document.head.appendChild(style);
  }
};
injectStyles();