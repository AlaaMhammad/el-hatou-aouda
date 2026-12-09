import { ImageWithFallback } from './figma/ImageWithFallback';

interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  const sections = [
    {
      title: 'قبول الشروط',
      content: 'باستخدامك لخدمات EL HATOU AOUDA، فإنك توافق على جميع الشروط والأحكام الموضحة في هذه الصفحة. إذا كنت لا توافق على هذه الشروط، يرجى عدم استخدام خدماتنا.',
      icon: (
        <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'الخدمات المقدمة',
      content: 'نقدم خدمات احترافية لقراءة وتصوير العدادات (الكهرباء، المياه، الغاز، التكييف). نلتزم بتقديم خدمة عالية الجودة مع تقارير مفصلة ودقيقة باستخدام تقنية OCR.',
      icon: (
        <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      title: 'الحجز والمواعيد',
      content: 'يجب حجز الخدمة قبل 24 ساعة على الأقل. يمكن إلغاء أو تعديل الحجز قبل 24 ساعة من الموعد المحدد. التأخير عن الموعد قد يؤدي إلى رسوم إضافية أو إعادة جدولة الخدمة.',
      icon: (
        <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: 'الدفع والأسعار',
      content: 'جميع الأسعار معروضة بالريال السعودي وتشمل ضريبة القيمة المضافة. يتم الدفع بعد إنجاز الخدمة. نقبل الدفع النقدي والإلكتروني عبر جميع وسائل الدفع المتاحة.',
      icon: (
        <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: 'المسؤولية',
      content: 'نتحمل مسؤولية دقة القراءات والتصوير الاحترافي للعدادات. لا نتحمل مسؤولية الأعطال الموجودة مسبقاً في العدادات أو الأنظمة أو أي أضرار ناتجة عنها.',
      icon: (
        <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: 'الإلغاء والاسترداد',
      content: 'يمكن إلغاء الحجز قبل 24 ساعة من الموعد مجاناً. الإلغاء خلال 24 ساعة من الموعد يخضع لرسوم إلغاء بنسبة 50% من قيمة الخدمة. لا يتم استرداد المبالغ بعد بدء الخدمة.',
      icon: (
        <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24" dir="rtl">
      {/* Header with Image */}
      <div className="relative h-64 overflow-hidden bg-[#2C5F2D]">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1764106813759-9ef7bf42a0af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWdhbCUyMGRvY3VtZW50JTIwdGVybXN8ZW58MXx8fHwxNzcyMzczNDAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Terms and Conditions"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 border-2 border-white/30">
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold mb-2">الشروط والأحكام</h1>
            <p className="text-white/90">يرجى قراءة الشروط بعناية</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-6 py-8">
        <button
          onClick={onBack}
          className="mb-6 px-4 py-2 bg-white border-2 border-[#E8E6E3] rounded-xl text-[#2C5F2D] text-sm font-medium hover:bg-[#2C5F2D] hover:text-white transition-all"
        >
          ← رجوع
        </button>

        {/* Introduction */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-[#E8E6E3] mb-6">
          <p className="text-[#2C3E50] leading-relaxed">
            مرحباً بك في <span className="font-bold text-[#2C5F2D]">EL HATOU AOUDA SERVICES GENERAUX</span>. هذه الشروط والأحكام تحكم استخدامك لخدماتنا في مجال قراءة وتصوير العدادات. باستخدامك لخدماتنا، فإنك توافق على الالتزام بهذه الشروط.
          </p>
        </div>

        {/* Effective Date */}
        <div className="bg-[#F5F9F5] rounded-2xl p-4 border-2 border-[#E8F5E9] mb-6 text-center">
          <p className="text-sm text-[#6B7280]">
            تاريخ السريان: <span className="font-medium text-[#2C3E50]">1 مارس 2026</span>
          </p>
        </div>

        {/* Terms Sections */}
        <div className="space-y-4 mb-6">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg border-2 border-[#E8E6E3] hover:border-[#2C5F2D] transition-all p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="bg-[#E8F5E9] rounded-2xl p-3">
                    {section.icon}
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-xs font-bold text-[#6B7280]">{index + 1}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-[#2C3E50] mb-2 text-lg">{section.title}</h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{section.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* User Responsibilities */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-[#E8E6E3] mb-6">
          <h3 className="font-bold text-[#2C3E50] mb-4 flex items-center gap-2">
            <div className="w-8 h-8 bg-[#E8F5E9] rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            مسؤوليات المستخدم
          </h3>
          <div className="space-y-3 text-sm text-[#6B7280]">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#2C5F2D] mt-2 flex-shrink-0"></div>
              <p className="leading-relaxed">توفير معلومات دقيقة وصحيحة عند الحجز</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#5B7B9C] mt-2 flex-shrink-0"></div>
              <p className="leading-relaxed">التأكد من إمكانية الوصول إلى الموقع والعدادات</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#2C5F2D] mt-2 flex-shrink-0"></div>
              <p className="leading-relaxed">الالتزام بالمواعيد المحددة</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#5B7B9C] mt-2 flex-shrink-0"></div>
              <p className="leading-relaxed">دفع المستحقات المالية في الوقت المحدد</p>
            </div>
          </div>
        </div>

        {/* Service Guarantee */}
        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-3xl p-6 shadow-lg border-2 border-emerald-200 mb-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-emerald-900 mb-2">ضمان الجودة</h3>
              <p className="text-sm text-emerald-800 leading-relaxed">
                نضمن دقة القراءات والتصوير الاحترافي. في حالة وجود أي مشكلة في الخدمة المقدمة، نلتزم بإعادة تنفيذها مجاناً خلال 7 أيام من تاريخ الخدمة الأصلية.
              </p>
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-[#E8E6E3] mb-6">
          <h3 className="font-bold text-[#2C3E50] mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            ملاحظات هامة
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-xl border border-amber-200">
              <svg className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-[#6B7280] leading-relaxed">
                جميع التقديرات الزمنية والأسعار تقريبية وقد تختلف حسب الظروف الفعلية
              </p>
            </div>
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-xl border border-blue-200">
              <svg className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-[#6B7280] leading-relaxed">
                نحتفظ بالحق في تعديل هذه الشروط في أي وقت مع إشعار مسبق
              </p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-[#2C5F2D] rounded-3xl p-8 shadow-xl text-center text-white">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-2">هل لديك استفسارات حول الشروط؟</h3>
          <p className="mb-6 text-white/90 text-sm">
            نحن هنا للإجابة على جميع أسئلتك
          </p>
          <a
            href="mailto:terms@elhatouaoudaservicesgeneraux.site"
            className="inline-block bg-white text-[#2C5F2D] px-8 py-3 rounded-2xl font-bold hover:bg-[#FAF8F5] transition-all hover:scale-105 shadow-xl"
          >
            تواصل معنا
          </a>
        </div>

        {/* Footer Note */}
        <p className="text-center text-xs text-[#6B7280] mt-6">
          بقبولك لهذه الشروط، فإنك توافق على الالتزام بجميع البنود المذكورة أعلاه
        </p>
      </div>
    </div>
  );
}
