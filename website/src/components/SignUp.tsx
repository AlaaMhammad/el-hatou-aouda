import { useState } from 'react';
import { User } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logoImg from "figma:asset/d2cf8c16e53085989588b62ea0b76e87d70a5b87.png";
import profileImg from "figma:asset/d250886101327dffa6f02bf46a210420cad80b70.png";

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
}

export function SignUp({ onSignUp, onBack }: SignUpProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !confirmPassword) {
      setError('يرجى ملء جميع الحقول');
      return;
    }

    if (password !== confirmPassword) {
      setError('كلمتا المرور غير متطابقتين');
      return;
    }

    if (password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    const userData: User = {
      name: name,
      email: email,
      photoURL: profileImg
    };

    onSignUp(userData);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col" dir="rtl">
      {/* Header with Image */}
      <div className="relative h-64 overflow-hidden bg-[#2C5F2D]">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1662601619308-3cd3038944b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMG1ldGVyJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzIzMDE1ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Smart Meter Technology"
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
            <h1 className="text-4xl font-bold mb-2">إنشاء حساب جديد</h1>
            <p className="text-white/90">انضم إلى خدمات قراءة العدادات</p>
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

          <h2 className="text-2xl font-bold text-[#2C3E50] mb-2">سجل معنا</h2>
          <p className="text-[#6B7280] mb-8">أنشئ حساباً جديداً للاستفادة من خدماتنا</p>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-2xl">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#2C3E50] mb-2">
                الاسم الكامل
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-4 bg-white border-2 border-[#E8E6E3] rounded-2xl focus:outline-none focus:border-[#2C5F2D] transition-all text-[#2C3E50]"
                placeholder="أدخل اسمك الكامل"
              />
            </div>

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
                placeholder="6 أحرف على الأقل"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#2C3E50] mb-2">
                تأكيد كلمة المرور
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-4 bg-white border-2 border-[#E8E6E3] rounded-2xl focus:outline-none focus:border-[#2C5F2D] transition-all text-[#2C3E50]"
                placeholder="أعد إدخال كلمة المرور"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#2C5F2D] text-white rounded-2xl font-bold hover:bg-[#1f4520] transition-all card-soft-shadow"
            >
              إنشاء الحساب
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-8 text-center">
            <p className="text-[#6B7280]">
              لديك حساب بالفعل؟{' '}
              <button
                onClick={onBack}
                className="text-[#2C5F2D] font-bold hover:text-[#1f4520] transition-colors"
              >
                تسجيل الدخول
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}