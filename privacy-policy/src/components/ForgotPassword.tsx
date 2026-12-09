import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('يرجى إدخال البريد الإلكتروني');
      return;
    }

    if (!email.includes('@')) {
      setError('يرجى إدخال بريد إلكتروني صحيح');
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex flex-col" dir="rtl">
        {/* Header with Image */}
        <div className="relative h-64 overflow-hidden bg-[#2C5F2D]">
          <div className="absolute inset-0 opacity-20">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1740908900906-a51032597559?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXNzd29yZCUyMHJlc2V0JTIwc2VjdXJpdHl8ZW58MXx8fHwxNzcyMzczMTEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Password Reset Security"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative h-full flex items-center justify-center">
            <div className="text-center text-white">
              <h1 className="text-4xl font-bold mb-2">تم الإرسال بنجاح!</h1>
              <p className="text-white/90">تحقق من بريدك الإلكتروني</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 px-6 py-8">
          <div className="max-w-md mx-auto">
            {/* Success Card */}
            <div className="bg-white rounded-3xl p-8 shadow-lg mb-6 text-center">
              {/* Success Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-[#E8F5E9] rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-[#2C3E50] mb-3">تم إرسال الرابط</h2>
              <p className="text-[#6B7280] mb-6">
                تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني
              </p>

              {/* Email Display */}
              <div className="bg-[#F5F9F5] rounded-2xl p-4 mb-6 border-2 border-[#E8F5E9]">
                <div className="flex items-center justify-center gap-3">
                  <svg className="w-5 h-5 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-[#2C3E50] font-medium">{email}</span>
                </div>
              </div>

              {/* Instructions */}
              <div className="bg-[#FAF8F5] rounded-2xl p-5 mb-6 text-right">
                <h3 className="font-medium text-[#2C3E50] mb-3 flex items-center gap-2">
                  <div className="w-6 h-6 bg-[#2C5F2D] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">!</span>
                  </div>
                  تعليمات مهمة:
                </h3>
                <ul className="space-y-2 text-sm text-[#6B7280]">
                  <li className="flex items-start gap-2">
                    <span className="text-[#2C5F2D] mt-1">•</span>
                    <span>تحقق من صندوق البريد الوارد</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#5B7B9C] mt-1">•</span>
                    <span>قد تجد الرسالة في مجلد الرسائل غير المرغوب فيها</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#2C5F2D] mt-1">•</span>
                    <span>الرابط صالح لمدة 24 ساعة</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Back Button */}
            <button
              onClick={onBack}
              className="w-full py-4 bg-[#2C5F2D] text-white rounded-2xl font-bold hover:bg-[#1f4520] transition-all card-soft-shadow"
            >
              العودة لتسجيل الدخول
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col" dir="rtl">
      {/* Header with Image */}
      <div className="relative h-64 overflow-hidden bg-[#2C5F2D]">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1740908900906-a51032597559?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXNzd29yZCUyMHJlc2V0JTIwc2VjdXJpdHl8ZW58MXx8fHwxNzcyMzczMTEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Password Reset Security"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl font-bold mb-2">نسيت كلمة المرور؟</h1>
            <p className="text-white/90">سنساعدك في استعادة حسابك</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-8">
        <div className="max-w-md mx-auto">
          <button
            onClick={onBack}
            className="mb-6 px-4 py-2 bg-white border-2 border-[#E8E6E3] rounded-xl text-[#2C5F2D] text-sm font-medium hover:bg-[#2C5F2D] hover:text-white transition-all"
          >
            ← رجوع
          </button>

          <h2 className="text-2xl font-bold text-[#2C3E50] mb-2">استعادة الحساب</h2>
          <p className="text-[#6B7280] mb-8">أدخل بريدك الإلكتروني لإعادة تعيين كلمة المرور</p>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-2xl">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#2C3E50] mb-2">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-4 bg-white border-2 border-[#E8E6E3] rounded-2xl focus:outline-none focus:border-[#2C5F2D] transition-all text-[#2C3E50]"
                placeholder="example@email.com"
              />
            </div>

            {/* Info Box */}
            <div className="bg-[#F5F9F5] rounded-2xl p-5 border-2 border-[#E8F5E9]">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#2C5F2D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#2C3E50] leading-relaxed">
                    أدخل البريد الإلكتروني المسجل لديك وسنرسل لك رابطاً لإعادة تعيين كلمة المرور
                  </p>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#2C5F2D] text-white rounded-2xl font-bold hover:bg-[#1f4520] transition-all card-soft-shadow"
            >
              إرسال رابط إعادة التعيين
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}