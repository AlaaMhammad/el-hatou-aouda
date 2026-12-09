import { User } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logoImg from "figma:asset/d2cf8c16e53085989588b62ea0b76e87d70a5b87.png";

interface MainHomeProps {
  user: User;
  onNavigate: (screen: string) => void;
}

export function MainHome({ user, onNavigate }: MainHomeProps) {
  return (
    <div className="min-h-screen bg-[#FAF8F5]" dir="rtl">
      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1624277607212-cf5d6ecaab09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjaXR5JTIwYnVpbGRpbmdzJTIwc2F1ZGklMjBhcmFiaWF8ZW58MXx8fHwxNzcyMzAyNTU3fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="EL HATOU AOUDA"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-transparent"></div>
        
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
          <div className="mb-6">
            <img 
              src={logoImg} 
              alt="EL HATOU AOUDA Logo" 
              className="w-32 h-32 mx-auto drop-shadow-2xl"
            />
          </div>
          
          <h1 className="text-5xl font-bold text-white mb-3 leading-tight">
            EL HATOU AOUDA
          </h1>
          <h2 className="text-3xl font-bold text-white/90 mb-6">
            خدمات عامة
          </h2>
          <p className="text-xl text-white/80 max-w-md mb-8 leading-relaxed">
            قراءة العدادات الذكية بدقة واحترافية عالية
          </p>
          
          <button
            onClick={() => onNavigate('meter-home')}
            className="bg-[#2C5F2D] hover:bg-[#1e4420] text-white px-10 py-4 rounded-full text-lg font-bold shadow-2xl hover:scale-105 transition-all"
          >
            ابدأ الآن
          </button>
        </div>
      </div>

      {/* Services Overview */}
      <div className="px-6 py-12">
        <h3 className="text-2xl font-bold text-[#2C3E50] mb-6 text-center">خدماتنا</h3>
        
        <div className="grid grid-cols-2 gap-4 mb-12">
          <div className="bg-white rounded-2xl p-6 card-soft-shadow">
            <div className="w-16 h-16 bg-[#ff8a3c]/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <div className="w-12 h-12 bg-[#ff8a3c] rounded-lg"></div>
            </div>
            <h4 className="text-lg font-bold text-[#2C3E50] text-center mb-2">قراءة الكهرباء</h4>
            <p className="text-sm text-[#6B7280] text-center">من 450 ر.س</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 card-soft-shadow">
            <div className="w-16 h-16 bg-[#5B7B9C]/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <div className="w-12 h-12 bg-[#5B7B9C] rounded-lg"></div>
            </div>
            <h4 className="text-lg font-bold text-[#2C3E50] text-center mb-2">قراءة المياه</h4>
            <p className="text-sm text-[#6B7280] text-center">من 600 ر.س</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 card-soft-shadow">
            <div className="w-16 h-16 bg-[#ff8a3c]/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <div className="w-12 h-12 bg-[#ff8a3c] rounded-lg"></div>
            </div>
            <h4 className="text-lg font-bold text-[#2C3E50] text-center mb-2">قراءة الغاز</h4>
            <p className="text-sm text-[#6B7280] text-center">من 800 ر.س</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 card-soft-shadow">
            <div className="w-16 h-16 bg-[#5B7B9C]/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <div className="w-12 h-12 bg-[#5B7B9C] rounded-lg"></div>
            </div>
            <h4 className="text-lg font-bold text-[#2C3E50] text-center mb-2">قراءة متعددة</h4>
            <p className="text-sm text-[#6B7280] text-center">من 1500 ر.س</p>
          </div>
        </div>

        {/* Features */}
        <div className="bg-[#2C5F2D] rounded-3xl p-8 mb-24 shadow-xl">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">لماذا نحن الأفضل؟</h3>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">دقة عالية</h4>
                <p className="text-white/80 text-sm">تقنية OCR الذكية لقراءة العدادات بدقة 99%</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">سرعة التنفيذ</h4>
                <p className="text-white/80 text-sm">إتمام الخدمة في نفس اليوم</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">فريق محترف</h4>
                <p className="text-white/80 text-sm">فريق مدرب ومعتمد بخبرة أكثر من 10 سنوات</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}