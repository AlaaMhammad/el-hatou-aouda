import { useState } from 'react';
import { User } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState('0501234567');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({ ...user, name, email });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#22a699] pb-32" dir="rtl">
      {/* Header */}
      <div className="px-6 pt-12 pb-8">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-lg hover:bg-gray-50 transition-all"
          >
            <svg className="w-6 h-6 text-[#2C3E50]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <h1 className="text-2xl font-bold text-white">تعديل الحساب</h1>
          
          <div className="w-14"></div>
        </div>

        {/* Profile Image */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-2xl overflow-hidden">
              <img
                src={user.photoURL}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute bottom-0 left-0 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-[#22a699] hover:bg-gray-50 transition-all">
              <svg className="w-5 h-5 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Main White Card */}
      <div className="bg-[#F5F5F5] rounded-t-[40px] px-6 pt-8 min-h-screen">
        <form onSubmit={handleSave} className="space-y-6">
          {/* Personal Info Card */}
          <div className="bg-white rounded-3xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-[#2C3E50] mb-6">المعلومات الشخصية</h3>
            
            <div className="space-y-5">
              {/* Name Input */}
              <div>
                <label className="block text-sm font-medium text-[#2C3E50] mb-2">الاسم الكامل</label>
                <div className="relative">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <svg className="w-5 h-5 text-[#9CA3AF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pr-12 pl-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#2C5F2D] transition-all bg-white text-[#2C3E50]"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-sm font-medium text-[#2C3E50] mb-2">البريد الإلكتروني</label>
                <div className="relative">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <svg className="w-5 h-5 text-[#9CA3AF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pr-12 pl-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#2C5F2D] transition-all bg-white text-[#2C3E50]"
                    placeholder="example@email.com"
                  />
                </div>
              </div>

              {/* Phone Input */}
              <div>
                <label className="block text-sm font-medium text-[#2C3E50] mb-2">رقم الجوال</label>
                <div className="relative">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <svg className="w-5 h-5 text-[#9CA3AF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pr-12 pl-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#2C5F2D] transition-all bg-white text-[#2C3E50]"
                    placeholder="05XXXXXXXX"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="w-full bg-[#2C5F2D] text-white py-5 rounded-3xl font-bold text-lg shadow-lg hover:bg-[#1f4420] transition-all flex items-center justify-center gap-3"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            حفظ التغييرات
          </button>
        </form>

        {/* Security Settings Card */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mt-6">
          <h3 className="text-xl font-bold text-[#2C3E50] mb-4">الأمان والخصوصية</h3>
          
          <div className="space-y-3">
            {/* Change Password */}
            <button className="w-full flex items-center justify-between p-4 bg-[#F5F9F5] rounded-2xl hover:bg-[#E8F5E9] transition-all group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E8F5E9] rounded-xl flex items-center justify-center group-hover:bg-white transition-all">
                  <svg className="w-5 h-5 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                </div>
                <span className="text-[#2C3E50] font-medium">تغيير كلمة المرور</span>
              </div>
              <svg className="w-5 h-5 text-[#9CA3AF] group-hover:text-[#2C5F2D] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Notification Settings */}
            <button className="w-full flex items-center justify-between p-4 bg-[#F5F9F5] rounded-2xl hover:bg-[#E8F5E9] transition-all group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E8F5E9] rounded-xl flex items-center justify-center group-hover:bg-white transition-all">
                  <svg className="w-5 h-5 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </div>
                <span className="text-[#2C3E50] font-medium">إعدادات الإشعارات</span>
              </div>
              <svg className="w-5 h-5 text-[#9CA3AF] group-hover:text-[#2C5F2D] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl">
            <div className="w-20 h-20 bg-gradient-to-br from-[#2C5F2D] to-[#4a9d4e] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-[#2C3E50] mb-2">تم الحفظ بنجاح!</h3>
            <p className="text-[#9CA3AF]">تم تحديث معلومات حسابك</p>
          </div>
        </div>
      )}
    </div>
  );
}