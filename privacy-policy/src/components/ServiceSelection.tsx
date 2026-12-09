import { ServiceType } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
  onBack: () => void;
}

export function ServiceSelection({ onSelectService, onBack }: ServiceSelectionProps) {
  const services = [
    {
      id: 'electricity' as ServiceType,
      title: 'قراءة عداد الكهرباء',
      description: 'قراءة دقيقة لعداد الكهرباء مع تصوير فوتوغرافي',
      price: '450',
      image: 'https://images.unsplash.com/photo-1564164494009-3876b2d197f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2l0eSUyMG1ldGVyJTIwd2FsbCUyMG1vdW50ZWR8ZW58MXx8fHwxNzcyMzAzMjI2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      color: '#2C5F2D'
    },
    {
      id: 'water' as ServiceType,
      title: 'قراءة عداد المياه',
      description: 'قراءة شاملة لعداد المياه مع كشف التسريبات',
      price: '600',
      image: 'https://images.unsplash.com/photo-1770731820162-7949cb626a28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMG1ldGVyJTIwYnJvbnplJTIwdmludGFnZXxlbnwxfHx8fDE3NzIzMDMyMjd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      color: '#5B7B9C'
    },
    {
      id: 'gas' as ServiceType,
      title: 'قراءة عداد الغاز',
      description: 'قراءة آمنة لعداد الغاز مع فحص السلامة',
      price: '800',
      image: 'https://images.unsplash.com/photo-1758721325804-d32a8ec71918?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXMlMjBtZXRlciUyMHJlc2lkZW50aWFsJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzcyMzAzMjI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      color: '#2C5F2D'
    },
    {
      id: 'ac' as ServiceType,
      title: 'قراءة عداد التكييف',
      description: 'قراءة متخصصة لعداد التكييف المركزي',
      price: '950',
      image: 'https://images.unsplash.com/photo-1754818046542-d2a352bfff09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBjb25kaXRpb25pbmclMjBtZXRlciUyMGh2YWN8ZW58MXx8fHwxNzcyMzAzMjI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      color: '#5B7B9C'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24" dir="rtl">
      {/* Green Header with Curve */}
      <div className="bg-[#2C5F2D] rounded-b-[40px] px-6 pt-12 pb-8 mb-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-1">
            <h1 className="text-white text-3xl font-bold">اختر الخدمة</h1>
            <button
              onClick={onBack}
              className="text-white/90 text-sm hover:text-white transition-colors"
            >
              رجوع
            </button>
          </div>
          <p className="text-white/80 text-sm">حدد نوع العداد المطلوب قراءته</p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-full px-5 py-4 flex items-center gap-3">
          <div className="w-5 h-5 rounded-full border-2 border-[#9CA3AF]"></div>
          <input
            type="text"
            placeholder="ابحث عن خدمة..."
            className="flex-1 bg-transparent outline-none text-[#6B7280] placeholder:text-[#9CA3AF]"
          />
        </div>
      </div>

      {/* Services List */}
      <div className="px-6 space-y-4">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => onSelectService(service.id)}
            className="w-full bg-white rounded-3xl p-5 card-soft-shadow hover:scale-[1.02] transition-all"
          >
            <div className="flex items-center gap-4">
              {/* Service Image - Circular on Right */}
              <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0 card-soft-shadow">
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Service Info - Center */}
              <div className="flex-1 text-right">
                <h2 className="text-xl font-bold text-[#2C3E50] mb-1 leading-tight">
                  {service.title}
                </h2>
                <p className="text-[#9CA3AF] text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Price Circle - Left */}
              <div 
                className="w-20 h-20 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg"
                style={{ backgroundColor: service.color }}
              >
                <div className="text-center">
                  <div className="text-white text-lg font-bold leading-tight">{service.price}</div>
                  <div className="text-white/90 text-xs">ر.س</div>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
