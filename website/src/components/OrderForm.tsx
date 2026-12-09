import { useState } from 'react';
import { ServiceType, Order } from '../App';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

const serviceNames: Record<ServiceType, string> = {
  electricity: 'قراءة عداد الكهرباء',
  water: 'قراءة عداد المياه',
  gas: 'قراءة عداد الغاز',
  ac: 'قراءة عداد التكييف',
  multiple: 'قراءة متعددة'
};

const buildingTypes = [
  { value: 'residential', label: 'سكني' },
  { value: 'commercial', label: 'تجاري' },
  { value: 'industrial', label: 'صناعي' },
  { value: 'administrative', label: 'إداري' },
  { value: 'villas', label: 'فلل' },
  { value: 'complex', label: 'مجمع سكني' }
];

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [address, setAddress] = useState('');
  const [meterCount, setMeterCount] = useState('');
  const [buildingType, setBuildingType] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!date) newErrors.date = 'يرجى اختيار التاريخ';
    if (!time) newErrors.time = 'يرجى اختيار الوقت';
    if (!address) newErrors.address = 'يرجى إدخال العنوان';
    if (!meterCount) newErrors.meterCount = 'يرجى إدخال عدد العدادات';
    if (!buildingType) newErrors.buildingType = 'يرجى اختيار نوع المبنى';

    const meterNum = parseInt(meterCount);
    if (meterCount && (isNaN(meterNum) || meterNum < 1)) {
      newErrors.meterCount = 'يرجى إدخال عدد صحيح';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const basePrice = {
      electricity: 450,
      water: 600,
      gas: 800,
      ac: 950,
      multiple: 1500
    }[serviceType];

    const meterNum = parseInt(meterCount);
    const price = Math.round(basePrice * (meterNum / 50));

    const estimatedHours = Math.ceil(meterNum / 12.5);
    const estimatedDuration = estimatedHours >= 24 
      ? `${Math.ceil(estimatedHours / 8)} ${Math.ceil(estimatedHours / 8) > 1 ? 'أيام' : 'يوم'}`
      : `${estimatedHours} ${estimatedHours > 1 ? 'ساعات' : 'ساعة'}`;

    onSubmit({
      serviceType,
      date,
      time,
      address,
      price,
      details: `${serviceNames[serviceType]} - ${meterNum} عداد`,
      meterCount: meterNum,
      estimatedDuration,
      buildingType: buildingTypes.find(b => b.value === buildingType)?.label,
      specialRequests: specialRequests || undefined
    });

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 2000);
  };

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-32" dir="rtl">
      {/* Header */}
      <div className="bg-[#2C5F2D] px-6 pt-12 pb-8">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onCancel}
            className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-lg hover:bg-gray-50 transition-all"
          >
            <svg className="w-6 h-6 text-[#2C3E50]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-2xl font-bold text-white">حجز خدمة جديدة</h1>
          <div className="w-14"></div>
        </div>

        {/* Service Type Badge */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl px-5 py-3 border border-white/20">
          <p className="text-white/70 text-sm mb-1">نوع الخدمة</p>
          <p className="text-white font-bold text-lg">{serviceNames[serviceType]}</p>
        </div>
      </div>

      {/* Form Container */}
      <div className="px-6 -mt-4">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Date Input */}
          <div className="bg-white rounded-3xl p-5 shadow-lg">
            <label className="block text-sm font-bold text-[#2C3E50] mb-3">
              <svg className="w-5 h-5 inline-block ml-2 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              تاريخ الخدمة
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={getTodayDate()}
              className={`w-full px-4 py-3 border-2 rounded-2xl focus:outline-none transition-all bg-[#FAF8F5] ${
                errors.date 
                  ? 'border-red-300 focus:border-red-500' 
                  : 'border-gray-200 focus:border-[#2C5F2D]'
              }`}
            />
            {errors.date && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors.date}
              </p>
            )}
          </div>

          {/* Time Input */}
          <div className="bg-white rounded-3xl p-5 shadow-lg">
            <label className="block text-sm font-bold text-[#2C3E50] mb-3">
              <svg className="w-5 h-5 inline-block ml-2 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              وقت الخدمة
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className={`w-full px-4 py-3 border-2 rounded-2xl focus:outline-none transition-all bg-[#FAF8F5] ${
                errors.time 
                  ? 'border-red-300 focus:border-red-500' 
                  : 'border-gray-200 focus:border-[#2C5F2D]'
              }`}
            />
            {errors.time && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors.time}
              </p>
            )}
          </div>

          {/* Meter Count */}
          <div className="bg-white rounded-3xl p-5 shadow-lg">
            <label className="block text-sm font-bold text-[#2C3E50] mb-3">
              <svg className="w-5 h-5 inline-block ml-2 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
              </svg>
              عدد العدادات
            </label>
            <input
              type="number"
              value={meterCount}
              onChange={(e) => setMeterCount(e.target.value)}
              min="1"
              className={`w-full px-4 py-3 border-2 rounded-2xl focus:outline-none transition-all bg-[#FAF8F5] ${
                errors.meterCount 
                  ? 'border-red-300 focus:border-red-500' 
                  : 'border-gray-200 focus:border-[#2C5F2D]'
              }`}
              placeholder="أدخل عدد العدادات المطلوب قراءتها"
            />
            {errors.meterCount && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors.meterCount}
              </p>
            )}
          </div>

          {/* Building Type */}
          <div className="bg-white rounded-3xl p-5 shadow-lg">
            <label className="block text-sm font-bold text-[#2C3E50] mb-3">
              <svg className="w-5 h-5 inline-block ml-2 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              نوع المبنى
            </label>
            <select
              value={buildingType}
              onChange={(e) => setBuildingType(e.target.value)}
              className={`w-full px-4 py-3 border-2 rounded-2xl focus:outline-none transition-all bg-[#FAF8F5] ${
                errors.buildingType 
                  ? 'border-red-300 focus:border-red-500' 
                  : 'border-gray-200 focus:border-[#2C5F2D]'
              }`}
            >
              <option value="">اختر نوع المبنى</option>
              {buildingTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            {errors.buildingType && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors.buildingType}
              </p>
            )}
          </div>

          {/* Address Input */}
          <div className="bg-white rounded-3xl p-5 shadow-lg">
            <label className="block text-sm font-bold text-[#2C3E50] mb-3">
              <svg className="w-5 h-5 inline-block ml-2 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              العنوان
            </label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={3}
              className={`w-full px-4 py-3 border-2 rounded-2xl focus:outline-none transition-all bg-[#FAF8F5] resize-none ${
                errors.address 
                  ? 'border-red-300 focus:border-red-500' 
                  : 'border-gray-200 focus:border-[#2C5F2D]'
              }`}
              placeholder="أدخل العنوان الكامل للموقع"
            />
            {errors.address && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {errors.address}
              </p>
            )}
          </div>

          {/* Special Requests */}
          <div className="bg-white rounded-3xl p-5 shadow-lg">
            <label className="block text-sm font-bold text-[#2C3E50] mb-3">
              <svg className="w-5 h-5 inline-block ml-2 text-[#5B7B9C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
              ملاحظات خاصة <span className="text-gray-400 font-normal">(اختياري)</span>
            </label>
            <textarea
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#5B7B9C] transition-all bg-[#FAF8F5] resize-none"
              placeholder="أي ملاحظات أو متطلبات خاصة"
            />
          </div>

          {/* Info Box */}
          <div className="bg-[#E8F5E9] border-2 border-[#2C5F2D]/20 rounded-3xl p-5">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#2C5F2D] flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-[#2C3E50] mb-2">معلومات مهمة</h4>
                <ul className="text-sm text-[#2C3E50]/80 space-y-2">
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-[#2C5F2D] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>سيتم التواصل معك لتأكيد الموعد</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-[#2C5F2D] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>التصوير الفوتوغرافي مشمول في الخدمة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-[#2C5F2D] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>ستحصل على تقرير مفصل بجميع القراءات</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#2C5F2D] hover:bg-[#234a24] text-white font-bold py-5 rounded-3xl shadow-lg transition-all flex items-center justify-center gap-3"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-lg">تأكيد الطلب</span>
          </button>
        </form>

        {/* Success Modal */}
        {showSuccess && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-6" dir="rtl">
            <div className="bg-white rounded-[32px] p-8 shadow-2xl max-w-sm w-full text-center">
              {/* Success Icon */}
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#E8F5E9] flex items-center justify-center">
                <svg className="w-12 h-12 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-[#2C3E50] mb-3">تم بنجاح!</h3>
              
              {/* Description */}
              <p className="text-[#6B7280] leading-relaxed">
                تم إرسال طلبك بنجاح وسيتم التواصل معك قريباً لتأكيد الموعد
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}