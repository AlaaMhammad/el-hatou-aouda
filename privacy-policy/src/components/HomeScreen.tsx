import { Order, User } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomeScreenProps {
  user: User;
  orders: Order[];
  onNavigate: (screen: string) => void;
  onStartScanning: () => void;
}

export function HomeScreen({ user, orders, onNavigate, onStartScanning }: HomeScreenProps) {
  const services = [
    {
      name: 'قراءة الكهرباء',
      nameShort: 'كهرباء',
      price: '450 ر.س',
      icon: '⚡',
      color: '#ff8a3c'
    },
    {
      name: 'قراءة المياه',
      nameShort: 'مياه',
      price: '600 ر.س',
      icon: '💧',
      color: '#5B7B9C'
    },
    {
      name: 'قراءة الغاز',
      nameShort: 'غاز',
      price: '800 ر.س',
      icon: '🔥',
      color: '#ff8a3c'
    },
    {
      name: 'قراءة التكييف',
      nameShort: 'تكييف',
      price: '900 ر.س',
      icon: '❄️',
      color: '#5B7B9C'
    },
    {
      name: 'قراءة متعددة',
      nameShort: 'متعدد',
      price: '1500 ر.س',
      icon: '📊',
      color: '#ff8a3c'
    },
    {
      name: 'فحص سريع',
      nameShort: 'فحص',
      price: '350 ر.س',
      icon: '🔍',
      color: '#5B7B9C'
    }
  ];

  // Check if user exists
  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5]" dir="rtl">
      {/* Green Header */}
      <div className="bg-[#2C5F2D] rounded-b-[40px] px-6 pt-12 pb-8">
        <div className="mb-6">
          <p className="text-white/80 text-sm mb-1">مرحباً، {user.name}!</p>
          <div className="flex items-center gap-2">
            <h1 className="text-white text-3xl font-bold">الرياض، 12345</h1>
            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full border-2 border-white"></div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-full px-5 py-4 flex items-center gap-3">
          <div className="w-5 h-5 rounded-full border-2 border-[#9CA3AF]"></div>
          <input
            type="text"
            placeholder="ما الخدمة التي تبحث عنها؟"
            className="flex-1 bg-transparent outline-none text-[#6B7280] placeholder:text-[#9CA3AF]"
          />
        </div>
      </div>

      {/* Services Grid */}
      <div className="px-6 py-8">
        <div className="grid grid-cols-3 gap-4 mb-8">
          {services.map((service, index) => (
            <button
              key={index}
              onClick={() => onNavigate('service')}
              className="bg-white rounded-3xl p-5 flex flex-col items-center justify-center gap-3 hover:scale-105 transition-all card-soft-shadow-hover min-h-[130px]"
            >
              <div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
                style={{ backgroundColor: `${service.color}20` }}
              >
                <span style={{ filter: 'grayscale(100%) brightness(0) saturate(100%)' }} className="opacity-0"></span>
                <div className="w-10 h-10 rounded-xl" style={{ backgroundColor: service.color }}></div>
              </div>
              <p className="text-sm font-bold text-[#2C3E50] text-center leading-tight">
                {service.nameShort}
              </p>
            </button>
          ))}
        </div>

        {/* Large Banner */}
        <div className="relative rounded-3xl overflow-hidden h-56 mb-24">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1759412393800-0ac06909423a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob21lJTIwZ2FyZGVuJTIwYmFja3lhcmR8ZW58MXx8fHwxNzcyMzAxNTg1fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Home Care"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
          
          <div className="absolute right-6 top-6">
            <h2 className="text-white text-3xl font-bold leading-tight mb-1">قراءة العدادات</h2>
            <p className="text-white text-3xl font-bold leading-tight">الذكية</p>
          </div>

          <button
            onClick={onStartScanning}
            className="absolute left-6 bottom-6 w-16 h-16 rounded-full bg-[#ff8a3c] flex items-center justify-center hover:scale-110 transition-all shadow-lg"
          >
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}