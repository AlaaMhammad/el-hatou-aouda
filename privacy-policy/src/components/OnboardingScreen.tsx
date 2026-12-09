import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const steps = [
  {
    title: 'وجه الكاميرا بدقة',
    description: 'ضع هاتفك مباشرة أمام أرقام العداد للحصول على أفضل نتيجة',
    imageUrl: 'https://images.unsplash.com/photo-1720190370264-15c444358c76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjB1c2luZyUyMHNtYXJ0cGhvbmUlMjBjYW1lcmElMjBzY2FubmluZ3xlbnwxfHx8fDE3NzIyOTk0OTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tips: [
      'اجعل الهاتف مستقيماً أمام الأرقام',
      'تأكد من رؤية جميع الأرقام بوضوح',
      'تجنب الانحراف أو الزوايا الجانبية'
    ],
    color: '#2C5F2D'
  },
  {
    title: 'دع الذكاء الاصطناعي يقرأ',
    description: 'ستقوم التقنية بالتعرف على الأرقام تلقائياً وبدقة عالية',
    imageUrl: 'https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzIyNTk0NTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tips: [
      'انتظر لحظات قليلة أثناء المعالجة',
      'لا تحرك الهاتف حتى يكتمل المسح',
      'ستحصل على تنبيه عند نجاح القراءة'
    ],
    color: '#5B7B9C'
  },
  {
    title: 'تأكد وادفع فاتورتك',
    description: 'راجع القراءة وتأكد منها قبل الحفظ والانتقال للدفع',
    imageUrl: 'https://images.unsplash.com/photo-1763729868283-2fa2d8ffe33b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXltZW50JTIwY29uZmlybWF0aW9uJTIwc3VjY2Vzc3xlbnwxfHx8fDE3NzIyOTk1MDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tips: [
      'تحقق من تطابق الأرقام مع العداد',
      'يمكنك التعديل يدوياً إذا لزم الأمر',
      'احفظ القراءة واستخدمها لدفع الفاتورة'
    ],
    color: '#2C5F2D'
  }
];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  
  const currentStepData = steps[currentStep];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col" dir="rtl">
      {/* Header */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-[#2C3E50]">كيف يعمل التطبيق</h1>
          <button
            onClick={handleSkip}
            className="text-sm text-[#6B7280] hover:text-[#2C3E50] transition-colors px-4 py-2 rounded-xl hover:bg-[#E8E6E3]"
          >
            تخطي
          </button>
        </div>
        
        {/* Progress Indicators */}
        <div className="flex gap-2">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`flex-1 h-1 rounded-full transition-all duration-300 ${
                index <= currentStep ? 'bg-[#2C5F2D]' : 'bg-[#E8E6E3]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 flex flex-col items-center justify-center pb-8">
        {/* Image */}
        <div className="mb-8 w-full max-w-md">
          <div className="relative rounded-3xl overflow-hidden card-soft-shadow aspect-square">
            <ImageWithFallback
              src={currentStepData.imageUrl}
              alt={currentStepData.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          </div>
        </div>

        {/* Step Number Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white rounded-full card-soft-shadow mb-4">
          <div 
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: currentStepData.color }}
          />
          <span className="text-sm font-medium text-[#6B7280]">
            خطوة {currentStep + 1} من {steps.length}
          </span>
        </div>

        {/* Title & Description */}
        <div className="text-center mb-8 max-w-md">
          <h2 className="text-2xl font-bold text-[#2C3E50] mb-3">
            {currentStepData.title}
          </h2>
          <p className="text-[#6B7280] leading-relaxed">
            {currentStepData.description}
          </p>
        </div>

        {/* Tips */}
        <div className="w-full max-w-md space-y-3">
          {currentStepData.tips.map((tip, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-4 bg-white rounded-2xl card-soft-shadow-hover transition-all"
            >
              <div 
                className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${currentStepData.color}20` }}
              >
                <div 
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: currentStepData.color }}
                />
              </div>
              <p className="flex-1 text-[#2C3E50] leading-relaxed text-sm">
                {tip}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="p-6">
        <button
          onClick={handleNext}
          className="w-full py-4 rounded-2xl font-bold text-white transition-all card-soft-shadow-hover"
          style={{ backgroundColor: currentStepData.color }}
        >
          {currentStep < steps.length - 1 ? 'التالي' : 'ابدأ الآن'}
        </button>
      </div>
    </div>
  );
}
