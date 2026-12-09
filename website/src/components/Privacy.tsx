import { ImageWithFallback } from './figma/ImageWithFallback';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  const sections = [
    {
      title: 'جمع البيانات',
      content: 'نقوم بجمع المعلومات الضرورية فقط لتقديم خدماتنا، بما في ذلك الاسم، البريد الإلكتروني، رقم الهاتف، وعنوان الموقع لتنفيذ خدمات قراءة العدادات.',
      icon: (
        <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      )
    },
    {
      title: 'حماية المعلومات',
      content: 'نستخدم أحدث تقنيات التشفير والأمان لحماية بياناتك الشخصية. جميع المعلومات محمية بطبقات أمان متعددة وتخزن بشكل آمن.',
      icon: (
        <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    },
    {
      title: 'استخدام البيانات',
      content: 'نستخدم معلوماتك فقط لتقديم وتحسين خدماتنا، التواصل معك بخصوص طلباتك، وإرسال تحديثات مهمة حول الخدمة والعروض الخاصة.',
      icon: (
        <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      )
    },
    {
      title: 'حقوقك',
      content: 'لك الحق في الوصول إلى بياناتك، تعديلها، أو طلب حذفها في أي وقت. يمكنك التواصل معنا لممارسة هذه الحقوق بكل سهولة.',
      icon: (
        <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: 'الصور والملفات',
      content: 'الصور الفوتوغرافية للعدادات يتم استخدامها فقط لأغراض توثيق القراءات والتقارير، ولا يتم مشاركتها مع أطراف ثالثة بدون إذنك.',
      icon: (
        <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      title: 'مشاركة البيانات',
      content: 'لا نقوم ببيع أو مشاركة معلوماتك الشخصية مع أطراف ثالثة لأغراض تسويقية. قد نشارك المعلومات فقط عند الحاجة القانونية أو لتنفيذ الخدمة.',
      icon: (
        <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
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
            src="https://images.unsplash.com/photo-1762340916350-ad5a3d620c16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcml2YWN5JTIwcHJvdGVjdGlvbiUyMHNlY3VyaXR5fGVufDF8fHx8MTc3MjM3MzQwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Privacy Protection"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 border-2 border-white/30">
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold mb-2">سياسة الخصوصية</h1>
            <p className="text-white/90">نحن نهتم بخصوصيتك وأمان بياناتك</p>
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
            في <span className="font-bold text-[#2C5F2D]">EL HATOU AOUDA SERVICES GENERAUX</span>، نلتزم بحماية خصوصيتك وأمان معلوماتك الشخصية. توضح هذه السياسة كيفية جمع واستخدام وحماية بياناتك عند استخدام خدماتنا لقراءة العدادات.
          </p>
        </div>

        {/* Last Updated */}
        <div className="bg-[#F5F9F5] rounded-2xl p-4 border-2 border-[#E8F5E9] mb-6 text-center">
          <p className="text-sm text-[#6B7280]">
            آخر تحديث: <span className="font-medium text-[#2C3E50]">1 مارس 2026</span>
          </p>
        </div>

        {/* Privacy Sections */}
        <div className="space-y-4 mb-6">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg border-2 border-[#E8E6E3] hover:border-[#2C5F2D] transition-all p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 bg-[#E8F5E9] rounded-2xl p-3">
                  {section.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-[#2C3E50] mb-2 text-lg">{section.title}</h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{section.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-[#E8E6E3] mb-6">
          <h3 className="font-bold text-[#2C3E50] mb-4">معلومات إضافية</h3>
          <div className="space-y-3 text-sm text-[#6B7280]">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#2C5F2D] mt-2 flex-shrink-0"></div>
              <p className="leading-relaxed">
                <span className="font-medium text-[#2C3E50]">ملفات تعريف الارتباط:</span> نستخدم ملفات تعريف الارتباط لتحسين تجربتك وتذكر تفضيلاتك.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#5B7B9C] mt-2 flex-shrink-0"></div>
              <p className="leading-relaxed">
                <span className="font-medium text-[#2C3E50]">الأطفال:</span> خدماتنا غير موجهة للأشخاص دون سن 18 عاماً.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#2C5F2D] mt-2 flex-shrink-0"></div>
              <p className="leading-relaxed">
                <span className="font-medium text-[#2C3E50]">التحديثات:</span> قد نقوم بتحديث هذه السياسة من وقت لآخر، وسنخطرك بأي تغييرات مهمة.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#5B7B9C] mt-2 flex-shrink-0"></div>
              <p className="leading-relaxed">
                <span className="font-medium text-[#2C3E50]">الموافقة:</span> باستخدامك لخدماتنا، فإنك توافق على سياسة الخصوصية هذه.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-[#2C5F2D] rounded-3xl p-8 shadow-xl text-center text-white">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-2">هل لديك أسئلة حول الخصوصية؟</h3>
          <p className="mb-6 text-white/90 text-sm">
            إذا كان لديك أي استفسارات حول سياسة الخصوصية، تواصل معنا
          </p>
          <a
            href="mailto:privacy@elhatouaoudaservicesgeneraux.site"
            className="inline-block bg-white text-[#2C5F2D] px-8 py-3 rounded-2xl font-bold hover:bg-[#FAF8F5] transition-all hover:scale-105 shadow-xl"
          >
            تواصل معنا
          </a>
        </div>

        {/* Footer Note */}
        <p className="text-center text-xs text-[#6B7280] mt-6">
          نحن ملتزمون بحماية خصوصيتك وأمان معلوماتك
        </p>
      </div>
    </div>
  );
}
