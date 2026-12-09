import { useState } from 'react';
import { User } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProfileProps {
  user: User;
  onNavigate: (screen: string) => void;
  onLogout: () => void;
  onDeleteAccount: () => void;
}

export function Profile({ user, onNavigate, onLogout, onDeleteAccount }: ProfileProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDeleteConfirm = () => {
    setShowDeleteConfirm(false);
    onDeleteAccount();
  };

  return (
    <div className="min-h-screen bg-[#22a699] pb-32" dir="rtl">
      {/* Header with Profile Image */}
      <div className="px-6 pt-12 pb-8">
        <div className="flex items-start justify-between mb-8">
          <button
            onClick={() => onNavigate('main-home')}
            className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-lg"
          >
            <svg className="w-6 h-6 text-[#2C3E50]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={() => onNavigate('account-info')}
            className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-lg"
          >
            <svg className="w-6 h-6 text-[#2C3E50]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>

        {/* Profile Image - Positioned on left */}
        <div className="w-32 h-32 rounded-full border-4 border-white shadow-2xl overflow-hidden">
          <img
            src={user.photoURL}
            alt={user.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Main White Card */}
      <div className="bg-[#F5F5F5] rounded-t-[40px] px-6 pt-8 min-h-screen">
        {/* Profile Info Section */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-[#2C3E50] mb-1">{user.name}</h2>
            <p className="text-[#9CA3AF] text-sm">{user.email}</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Total Orders Card */}
            <div className="bg-white border-2 border-gray-100 rounded-3xl p-6">
              <div className="w-12 h-12 rounded-2xl bg-[#E8F5E9] flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-[#2C3E50] mb-1">12</div>
              <div className="text-sm text-[#9CA3AF]">إجمالي الطلبات</div>
            </div>

            {/* Rating Card */}
            <div className="bg-white border-2 border-gray-100 rounded-3xl p-6">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF9E6] flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[#FFB800]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-[#2C3E50] mb-1">4.8</div>
              <div className="text-sm text-[#9CA3AF]">التقييم</div>
            </div>

            {/* Completed Orders Card */}
            <div className="bg-white border-2 border-gray-100 rounded-3xl p-6">
              <div className="w-12 h-12 rounded-2xl bg-[#E8F5E9] flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-[#2C3E50] mb-1">10</div>
              <div className="text-sm text-[#9CA3AF]">طلبات مكتملة</div>
            </div>

            {/* Loyalty Points Card */}
            <div className="bg-white border-2 border-gray-100 rounded-3xl p-6">
              <div className="w-12 h-12 rounded-2xl bg-[#F3E8FF] flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[#9333EA]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-[#2C3E50] mb-1">250</div>
              <div className="text-sm text-[#9CA3AF]">نقاط الولاء</div>
            </div>
          </div>
        </div>

        {/* Support & Legal Links */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
          <h3 className="text-xl font-bold text-[#2C3E50] mb-4">الدعم والمساعدة</h3>
          <div className="space-y-3">
            {/* Help & Support */}
            <button
              onClick={() => onNavigate('help')}
              className="w-full flex items-center justify-between p-4 bg-[#F5F9F5] rounded-2xl hover:bg-[#E8F5E9] transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E8F5E9] rounded-xl flex items-center justify-center group-hover:bg-white transition-all">
                  <svg className="w-5 h-5 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-[#2C3E50] font-medium">المساعدة والدعم</span>
              </div>
              <svg className="w-5 h-5 text-[#9CA3AF] group-hover:text-[#2C5F2D] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Privacy Policy */}
            <button
              onClick={() => onNavigate('privacy')}
              className="w-full flex items-center justify-between p-4 bg-[#F5F9F5] rounded-2xl hover:bg-[#E8F5E9] transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E8F5E9] rounded-xl flex items-center justify-center group-hover:bg-white transition-all">
                  <svg className="w-5 h-5 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="text-[#2C3E50] font-medium">سياسة الخصوصية</span>
              </div>
              <svg className="w-5 h-5 text-[#9CA3AF] group-hover:text-[#2C5F2D] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Terms & Conditions */}
            <button
              onClick={() => onNavigate('terms')}
              className="w-full flex items-center justify-between p-4 bg-[#F5F9F5] rounded-2xl hover:bg-[#E8F5E9] transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E8F5E9] rounded-xl flex items-center justify-center group-hover:bg-white transition-all">
                  <svg className="w-5 h-5 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <span className="text-[#2C3E50] font-medium">الشروط والأحكام</span>
              </div>
              <svg className="w-5 h-5 text-[#9CA3AF] group-hover:text-[#2C5F2D] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="w-full bg-white rounded-3xl p-5 shadow-lg flex items-center justify-center gap-3 hover:bg-red-50 transition-all group mb-6"
        >
          <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span className="text-red-500 font-bold text-lg">تسجيل الخروج</span>
        </button>

        {/* Delete Account Button */}
        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="w-full bg-white rounded-3xl p-5 shadow-lg flex items-center justify-center gap-3 hover:bg-red-50 transition-all group mb-6"
        >
          <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span className="text-red-500 font-bold text-lg">حذف الحساب</span>
        </button>

        {/* Delete Account Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-6" dir="rtl">
            <div className="bg-white rounded-[32px] p-8 shadow-2xl max-w-sm w-full">
              {/* Warning Icon */}
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-50 flex items-center justify-center">
                <svg className="w-10 h-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-[#2C3E50] mb-3 text-center">تأكيد حذف الحساب</h3>
              
              {/* Description */}
              <p className="text-[#6B7280] text-center mb-8 leading-relaxed">
                هل أنت متأكد من رغبتك في حذف حسابك نهائياً؟ سيتم حذف جميع بياناتك وطلباتك ولن تتمكن من استرجاعها.
              </p>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 bg-[#F5F5F5] hover:bg-[#E5E5E5] rounded-2xl py-4 text-[#2C3E50] font-bold transition-all"
                >
                  إلغاء
                </button>
                <button
                  onClick={handleDeleteConfirm}
                  className="flex-1 bg-red-500 hover:bg-red-600 rounded-2xl py-4 text-white font-bold transition-all shadow-lg"
                >
                  حذف الحساب
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}