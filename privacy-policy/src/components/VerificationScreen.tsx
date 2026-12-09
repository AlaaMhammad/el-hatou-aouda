import { useState } from 'react';
import { ScanData } from '../App';

interface VerificationScreenProps {
  scanData: ScanData;
  onConfirm: () => void;
  onEdit: () => void;
  onCancel: () => void;
}

export function VerificationScreen({ scanData, onConfirm, onEdit, onCancel }: VerificationScreenProps) {
  const [editedReading, setEditedReading] = useState(scanData.reading.toString());
  const [isEditing, setIsEditing] = useState(false);

  const handleConfirmEdit = () => {
    if (editedReading && !isNaN(Number(editedReading))) {
      scanData.reading = Number(editedReading);
      scanData.confidence = 100;
      setIsEditing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col" dir="rtl">
      {/* Header */}
      <div className="p-6 bg-white card-soft-shadow">
        <div className="flex items-center justify-between">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-xl bg-[#E8E6E3] hover:bg-[#d0cec9] transition-all text-[#2C3E50] text-sm font-medium"
          >
            رجوع
          </button>
          <h2 className="text-lg font-bold text-[#2C3E50]">تأكيد القراءة</h2>
          <div className="w-16" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 flex flex-col items-center justify-center">
        {/* Success Indicator */}
        <div className="mb-8">
          <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center card-soft-shadow">
            <div className="w-12 h-7 border-b-[6px] border-l-[6px] border-white transform rotate-[-45deg] translate-y-[-4px]"></div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-[#2C3E50] mb-2">تأكدنا من الأرقام</h2>
        <p className="text-[#6B7280] mb-8 text-center">هل الأرقام الممسوحة تطابق عدادك؟</p>

        {/* Reading Display */}
        <div className="w-full max-w-md mb-8">
          <div className="bg-white rounded-3xl p-8 card-soft-shadow">
            {/* Meter Number */}
            <div className="text-center mb-6">
              <div className="text-sm text-[#6B7280] mb-2">رقم العداد</div>
              <div className="text-lg font-bold text-[#2C3E50]">{scanData.meterNumber}</div>
            </div>

            {/* Divider */}
            <div className="h-px bg-[#E8E6E3] mb-6"></div>

            {/* Reading */}
            <div className="text-center">
              <div className="text-sm text-[#6B7280] mb-3">القراءة</div>
              {isEditing ? (
                <input
                  type="number"
                  value={editedReading}
                  onChange={(e) => setEditedReading(e.target.value)}
                  className="w-full text-5xl font-bold text-center text-[#2C5F2D] bg-[#FAF8F5] rounded-2xl p-4 border-2 border-[#2C5F2D] focus:outline-none"
                  autoFocus
                />
              ) : (
                <div className="text-6xl font-bold text-[#2C5F2D]">
                  {scanData.reading.toLocaleString('ar-SA')}
                </div>
              )}
            </div>

            {/* Confidence */}
            <div className="mt-6 flex items-center justify-center">
              <div className="px-4 py-2 bg-emerald-50 rounded-full border-2 border-emerald-200">
                <span className="text-sm font-medium text-emerald-700">
                  دقة: {scanData.confidence}%
                </span>
              </div>
            </div>

            {/* Edit Button */}
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="mt-6 w-full py-3 bg-[#E8E6E3] hover:bg-[#d0cec9] text-[#2C3E50] rounded-2xl font-medium transition-all"
              >
                تعديل القراءة
              </button>
            )}
          </div>
        </div>

        {/* Info Box */}
        <div className="w-full max-w-md bg-amber-50 rounded-2xl p-5 border-2 border-amber-200 mb-6">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-white text-xl font-bold mt-0.5">
              !
            </div>
            <div>
              <h4 className="font-medium text-amber-900 mb-1">تحقق جيداً</h4>
              <p className="text-sm text-amber-800 leading-relaxed">
                تأكد من مطابقة الأرقام مع العداد لضمان دقة الفاتورة
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="p-6 space-y-3">
        {isEditing ? (
          <>
            <button
              onClick={handleConfirmEdit}
              disabled={!editedReading || isNaN(Number(editedReading))}
              className="w-full py-4 bg-[#2C5F2D] text-white rounded-2xl font-bold hover:bg-[#1f4520] transition-all disabled:opacity-50 card-soft-shadow"
            >
              حفظ التعديل
            </button>
            <button
              onClick={() => {
                setEditedReading(scanData.reading.toString());
                setIsEditing(false);
              }}
              className="w-full py-4 bg-[#E8E6E3] hover:bg-[#d0cec9] text-[#2C3E50] rounded-2xl font-medium transition-all"
            >
              إلغاء
            </button>
          </>
        ) : (
          <>
            <button
              onClick={onConfirm}
              className="w-full py-5 bg-[#2C5F2D] text-white rounded-2xl font-bold hover:bg-[#1f4520] transition-all card-soft-shadow"
            >
              تأكيد وحفظ القراءة
            </button>

            <button
              onClick={onEdit}
              className="w-full py-4 bg-white border-2 border-[#E8E6E3] hover:bg-[#FAF8F5] text-[#2C3E50] rounded-2xl font-medium transition-all"
            >
              إعادة المسح
            </button>
          </>
        )}
      </div>
    </div>
  );
}
