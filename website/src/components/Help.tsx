import { ImageWithFallback } from './figma/ImageWithFallback';

interface HelpProps {
  onBack: () => void;
}

const faqs = [
  {
    question: 'كيف يمكنني حجز خدمة قراءة العدادات؟',
    answer: 'اختر نوع العداد المطلوب من قائمة الخدمات، ثم املأ تفاصيل الطلب من التاريخ والوقت والموقع، وسيتم التواصل معك لتأكيد الموعد.'
  },
  {
    question: 'هل التصوير الفوتوغرافي مشمول في الخدمة؟',
    answer: 'نعم، جميع خدماتنا تشمل التصوير الفوتوغرافي الاحترافي للعدادات مع تقرير مفصل بالقراءات وتقنية OCR الذكية.'
  },
  {
    question: 'كم يستغرق إنجاز قراءة العدادات؟',
    answer: 'يعتمد ذلك على عدد العدادات ونوع الخدمة. في المتوسط نقوم بقراءة 12-15 عداد في الساعة الواحدة مع التصوير والتوثيق.'
  },
  {
    question: 'هل يمكن إلغاء أو تعديل الحجز؟',
    answer: 'نعم، يمكنك إلغاء أو تعديل الحجز قبل 24 ساعة من الموعد المحدد بدون أي رسوم إضافية.'
  },
  {
    question: 'ما أنواع العدادات التي تقرؤونها؟',
    answer: 'نقدم خدمات قراءة عدادات الكهرباء، المياه، الغاز، التكييف، بالإضافة إلى الخدمات المتعددة للمجمعات والمباني الكبيرة.'
  },
  {
    question: 'ما هي تقنية OCR وكيف تساعدني؟',
    answer: 'تقنية OCR (التعرف الضوئي على الحروف) تتيح مسح قراءات العدادات تلقائياً من الصور، مما يضمن الدقة ويوفر الوقت والجهد.'
  }
];

export function Help({ onBack }: HelpProps) {
  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24" dir="rtl">
      {/* Header with Image */}
      <div className="relative h-64 overflow-hidden bg-[#2C5F2D]">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1553775282-20af80779df7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHN1cHBvcnQlMjBzZXJ2aWNlfGVufDF8fHx8MTc3MjM2MjY1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Customer Support"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl font-bold mb-2">المساعدة والدعم</h1>
            <p className="text-white/90">نحن هنا لمساعدتك في أي وقت</p>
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

        {/* Contact Cards */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <a
            href="tel:+966123456789"
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all text-center border-2 border-transparent hover:border-[#2C5F2D]"
          >
            <div className="w-14 h-14 bg-[#E8F5E9] rounded-2xl flex items-center justify-center mx-auto mb-3">
              <svg className="w-7 h-7 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="font-bold text-[#2C3E50] mb-1 text-sm">اتصل بنا</h3>
            <p className="text-xs text-[#6B7280]">متاح 24/7</p>
          </a>

          <a
            href="mailto:support@elhatouaoudaservicesgeneraux.site"
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all text-center border-2 border-transparent hover:border-[#5B7B9C]"
          >
            <div className="w-14 h-14 bg-[#E3F2FD] rounded-2xl flex items-center justify-center mx-auto mb-3">
              <svg className="w-7 h-7 text-[#5B7B9C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-bold text-[#2C3E50] mb-1 text-sm">راسلنا</h3>
            <p className="text-xs text-[#6B7280]">رد سريع</p>
          </a>
        </div>

        {/* Working Hours */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-8 border-2 border-[#E8E6E3]">
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-14 h-14 bg-[#E8F5E9] rounded-2xl flex items-center justify-center">
              <svg className="w-7 h-7 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-[#2C3E50] mb-2">ساعات العمل</h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                السبت - الخميس: 8:00 صباحاً - 8:00 مساءً
                <br />
                الجمعة: مغلق
              </p>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-[#2C3E50] mb-4 flex items-center gap-2">
            <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            الأسئلة الشائعة
          </h2>
          
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-white rounded-2xl shadow-lg border-2 border-[#E8E6E3] hover:border-[#2C5F2D] transition-all overflow-hidden"
              >
                <summary className="cursor-pointer p-5 font-medium text-[#2C3E50] hover:text-[#2C5F2D] transition-colors flex items-center justify-between">
                  <span className="flex-1 pr-3">{faq.question}</span>
                  <svg
                    className="w-5 h-5 text-[#6B7280] group-open:rotate-180 transition-transform flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5">
                  <div className="h-px bg-[#E8E6E3] mb-4"></div>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-[#E8E6E3]">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-[#E8F5E9] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#2C3E50] mb-2">تواصل معنا</h3>
            <p className="text-[#6B7280] text-sm mb-6">نحن هنا للإجابة على جميع استفساراتك</p>
          </div>

          <div className="space-y-4">
            <a
              href="mailto:support@elhatouaoudaservicesgeneraux.site"
              className="w-full block py-4 bg-[#2C5F2D] text-white rounded-2xl font-bold hover:bg-[#1f4520] transition-all card-soft-shadow text-center"
            >
              إرسال رسالة
            </a>

            <a
              href="tel:+966123456789"
              className="block text-center py-4 border-2 border-[#2C5F2D] rounded-2xl text-[#2C5F2D] hover:bg-[#2C5F2D] hover:text-white transition-all font-medium"
            >
              اتصل الآن
            </a>
          </div>
        </div>

        {/* Contact Details */}
        <div className="mt-6 bg-[#F5F9F5] rounded-3xl p-6 border-2 border-[#E8F5E9]">
          <h3 className="font-bold text-[#2C3E50] mb-4">معلومات الاتصال</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3 text-[#6B7280]">
              <svg className="w-5 h-5 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>+966 12 345 6789</span>
            </div>
            <div className="flex items-center gap-3 text-[#6B7280]">
              <svg className="w-5 h-5 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>support@elhatouaoudaservicesgeneraux.site</span>
            </div>
            <div className="flex items-center gap-3 text-[#6B7280]">
              <svg className="w-5 h-5 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 919-9" />
              </svg>
              <span>www.elhatouaoudaservicesgeneraux.site</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}