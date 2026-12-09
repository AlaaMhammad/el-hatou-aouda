import { ImageWithFallback } from './figma/ImageWithFallback';

interface ImpactScreenProps {
  onContinue: () => void;
}

export function ImpactScreen({ onContinue }: ImpactScreenProps) {
  const savings = [
    {
      title: 'توفير مالي',
      description: 'وفّر حتى 30% من فاتورتك الشهرية',
      value: '30%',
      color: '#2C5F2D'
    },
    {
      title: 'صديق للبيئة',
      description: 'تقليل البصمة الكربونية',
      value: '250kg',
      color: '#10b981'
    },
    {
      title: 'تحكم أفضل',
      description: 'راقب استهلاكك بدقة',
      value: '100%',
      color: '#5B7B9C'
    }
  ];

  const tips = [
    {
      text: 'افصل الأجهزة غير المستخدمة',
      impact: 'توفير 10-15% من الكهرباء'
    },
    {
      text: 'إصلاح التسريبات فوراً',
      impact: 'توفير حتى 200 لتر يومياً'
    },
    {
      text: 'استخدام أجهزة موفرة للطاقة',
      impact: 'تخفيض الاستهلاك 20-40%'
    }
  ];

  const comparison = {
    without: [
      'تقديرات غير دقيقة',
      'فواتير مفاجئة',
      'عدم معرفة الاستهلاك',
      'إهدار الموارد'
    ],
    with: [
      'قراءات دقيقة 100%',
      'فواتير متوقعة',
      'متابعة مستمرة',
      'توفير ملموس'
    ]
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24" dir="rtl">
      {/* Header with Image */}
      <div className="relative overflow-hidden bg-[#2C5F2D] mb-6">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1761815139336-40b16b4cb8ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmVyZ3klMjBzYXZpbmclMjBncmVlbnxlbnwxfHx8fDE3NzIyOTk1MDF8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Energy Saving"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative p-8 text-center text-white">
          <h1 className="text-3xl font-bold mb-2">كيف نساعدك</h1>
          <p className="opacity-90">القيمة المضافة من خدماتنا</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 space-y-6">
        {/* Savings Cards */}
        <div className="grid grid-cols-3 gap-3">
          {savings.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-4 card-soft-shadow-hover transition-all"
            >
              <div 
                className="rounded-xl p-3 mb-3"
                style={{ backgroundColor: `${item.color}15` }}
              >
                <div 
                  className="text-2xl font-bold text-center"
                  style={{ color: item.color }}
                >
                  {item.value}
                </div>
              </div>
              <div className="text-xs font-medium text-[#2C3E50] text-center mb-1">{item.title}</div>
              <div className="text-[10px] text-[#6B7280] text-center leading-tight">{item.description}</div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-3xl p-6 card-soft-shadow">
          <h3 className="text-xl font-bold text-[#2C3E50] mb-6 text-center">المقارنة</h3>
          
          <div className="grid grid-cols-2 gap-4">
            {/* Without App */}
            <div>
              <div className="flex items-center gap-2 mb-4 pb-3 border-b-2 border-red-200">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600 text-lg font-bold">✕</span>
                </div>
                <h4 className="font-bold text-[#2C3E50] text-sm">بدون التطبيق</h4>
              </div>
              <div className="space-y-3">
                {comparison.without.map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 flex-shrink-0"></div>
                    <span className="text-sm text-[#6B7280] leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* With App */}
            <div>
              <div className="flex items-center gap-2 mb-4 pb-3 border-b-2 border-emerald-200">
                <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                  <div className="w-4 h-2.5 border-b-2 border-l-2 border-emerald-600 transform rotate-[-45deg] translate-y-[-1px]"></div>
                </div>
                <h4 className="font-bold text-[#2C3E50] text-sm">مع التطبيق</h4>
              </div>
              <div className="space-y-3">
                {comparison.with.map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0"></div>
                    <span className="text-sm text-[#2C3E50] leading-relaxed font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-white rounded-3xl p-6 card-soft-shadow">
          <h3 className="text-xl font-bold text-[#2C3E50] mb-5">نصائح للتوفير</h3>

          <div className="space-y-3">
            {tips.map((tip, index) => (
              <div
                key={index}
                className="p-4 bg-[#FAF8F5] rounded-2xl border-2 border-[#E8E6E3] hover:border-[#2C5F2D] transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#2C5F2D] rounded-xl flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-[#2C3E50] mb-1">{tip.text}</h4>
                    <p className="text-sm text-[#6B7280]">{tip.impact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Environmental Badge */}
        <div className="relative overflow-hidden bg-emerald-50 rounded-3xl p-8 border-2 border-emerald-200 text-center">
          <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-200 rounded-full opacity-20 -translate-x-16 -translate-y-16"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-emerald-200 rounded-full opacity-20 translate-x-12 translate-y-12"></div>
          
          <div className="relative">
            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 card-soft-shadow">
              <div className="w-10 h-6 border-b-4 border-l-4 border-white transform rotate-[-45deg] translate-y-[-3px]"></div>
            </div>
            <h3 className="text-xl font-bold text-emerald-900 mb-2">شارة صديق البيئة</h3>
            <p className="text-emerald-800 text-sm mb-4">
              أنت تساهم في حماية البيئة من خلال تقليل استهلاك الطاقة
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full card-soft-shadow">
              <span className="text-sm font-bold text-emerald-900">مستوى: صديق متميز</span>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <button
          onClick={onContinue}
          className="w-full py-5 bg-[#2C5F2D] text-white rounded-2xl font-bold hover:bg-[#1f4520] transition-all card-soft-shadow"
        >
          متابعة
        </button>
      </div>
    </div>
  );
}
