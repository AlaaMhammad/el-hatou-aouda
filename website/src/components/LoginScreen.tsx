import { useState } from 'react';
import { User } from '../AppWrapper';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logoImg from "figma:asset/d2cf8c16e53085989588b62ea0b76e87d70a5b87.png";
import profileImg from "figma:asset/d250886101327dffa6f02bf46a210420cad80b70.png";

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onNavigate: (screen: string) => void;
}

export function LoginScreen({ onLogin, onNavigate }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('يرجى إدخال البريد الإلكتروني وكلمة المرور');
      return;
    }

    // Create user object
    const userData = {
      name: 'أحمد عايد',
      email: email,
      photoURL: profileImg
    };

    onLogin(userData);
  };

  const handleDemoLogin = () => {
    const userData = {
      name: 'أحمد عايد',
      email: 'demo@elhatouaoudaservicesgeneraux.site',
      photoURL: profileImg
    };
    onLogin(userData);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col" dir="rtl">
      {/* Back to Website Button */}
      <div className="absolute top-6 left-6 z-10">
        <a 
          href="/"
          className="flex items-center gap-2 bg-white/90 backdrop-blur-md text-[#2C5F2D] px-4 py-2 rounded-xl hover:bg-white transition-all shadow-lg"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="font-medium">العودة للموقع</span>
        </a>
      </div>

      {/* Header with Image */}
      <div className="relative h-64 overflow-hidden bg-[#2C5F2D]">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1768388597948-ba4e4dd13300?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2l0eSUyMG1ldGVyJTIwcmVhZGluZ3xlbnwxfHx8fDE3NzIyOTk5MTN8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Meter Reading"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white">
            <div className="mb-4 flex justify-center">
              <img 
                src={logoImg} 
                alt="EL HATOU AOUDA Logo" 
                className="w-28 h-28 drop-shadow-2xl"
              />
            </div>
            <h1 className="text-4xl font-bold mb-2">EL HATOU AOUDA</h1>
            <p className="text-white/90">قراءة العدادات الذكية</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-8">
        <div className="max-w-md mx-auto">
          <h2 className="text-2xl font-bold text-[#2C3E50] mb-2">تسجيل الدخول</h2>
          <p className="text-[#6B7280] mb-8">ادخل إلى حسابك لبدء قراءة العدادات</p>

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

            <div>
              <label className="block text-sm font-medium text-[#2C3E50] mb-2">
                كلمة المرور
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-4 bg-white border-2 border-[#E8E6E3] rounded-2xl focus:outline-none focus:border-[#2C5F2D] transition-all text-[#2C3E50]"
                placeholder="•••••••"
              />
            </div>

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => onNavigate('forgot-password')}
                className="text-sm text-[#5B7B9C] hover:text-[#2C5F2D] transition-colors"
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#2C5F2D] text-white rounded-2xl font-bold hover:bg-[#1f4520] transition-all card-soft-shadow"
            >
              تسجيل الدخول
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-8 text-center">
            <p className="text-[#6B7280]">
              ليس لديك حساب؟{' '}
              <button
                onClick={() => onNavigate('signup')}
                className="text-[#2C5F2D] font-bold hover:text-[#1f4520] transition-colors"
              >
                إنشاء حساب جديد
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}