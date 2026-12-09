interface BottomNavProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
  onStartScanning: () => void;
}

export function BottomNav({ currentScreen, onNavigate, onStartScanning }: BottomNavProps) {
  const isHome = currentScreen === 'main-home' || currentScreen === 'meter-home';
  const isHistory = currentScreen === 'history';
  const isProfile = currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms';
  
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-50">
      <div className="bg-[#2C5F2D] rounded-full px-6 py-4 flex items-center justify-around shadow-2xl">
        {/* الرئيسية */}
        <button 
          onClick={() => onNavigate('main-home')}
          className="flex flex-col items-center gap-1 relative"
        >
          {isHome && <div className="absolute -inset-3 bg-white rounded-full"></div>}
          <div className={`relative w-14 h-14 rounded-full flex items-center justify-center transition-all ${
            isHome ? 'bg-white' : 'bg-transparent'
          }`}>
            <svg className={`w-7 h-7 transition-colors ${isHome ? 'text-[#2C5F2D]' : 'text-white/70'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
        </button>

        {/* احجز خدمة */}
        <button 
          onClick={onStartScanning}
          className="flex flex-col items-center gap-1"
        >
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
        </button>

        {/* طلباتي */}
        <button 
          onClick={() => onNavigate('history')}
          className="flex flex-col items-center gap-1 relative"
        >
          {isHistory && <div className="absolute -inset-3 bg-white rounded-full"></div>}
          <div className={`relative w-14 h-14 rounded-full flex items-center justify-center transition-all ${
            isHistory ? 'bg-white' : 'bg-transparent'
          }`}>
            <svg className={`w-8 h-8 transition-colors ${isHistory ? 'text-[#2C5F2D]' : 'text-white/70'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        </button>

        {/* الحساب */}
        <button 
          onClick={() => onNavigate('profile')}
          className="flex flex-col items-center gap-1 relative"
        >
          {isProfile && <div className="absolute -inset-3 bg-white rounded-full"></div>}
          <div className={`relative w-14 h-14 rounded-full flex items-center justify-center transition-all ${
            isProfile ? 'bg-white' : 'bg-transparent'
          }`}>
            <svg className={`w-7 h-7 transition-colors ${isProfile ? 'text-[#2C5F2D]' : 'text-white/70'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </button>
      </div>
    </div>
  );
}