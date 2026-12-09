import { X, AlertTriangle, Trash2 } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteAccountModal({ isOpen, onClose, onConfirm }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-300" dir="rtl">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl animate-in zoom-in duration-300">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-red-500 to-red-600 p-6 rounded-t-3xl">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-16 -translate-y-16"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-x-12 translate-y-12"></div>
          
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border-2 border-white/30">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">تأكيد حذف الحساب</h2>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="bg-red-50 rounded-2xl p-5 border-2 border-red-200 mb-6">
            <div className="flex gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-bold text-red-900 mb-2">تحذير هام!</h3>
                <p className="text-sm text-red-800 leading-relaxed">
                  هذا الإجراء لا يمكن التراجع عنه. سيتم حذف حسابك وجميع بياناتك بشكل نهائي.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <h4 className="font-medium text-gray-800 mb-3">سيتم حذف:</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <span className="text-sm text-gray-700">معلومات الحساب الشخصي</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <span className="text-sm text-gray-700">سجل الطلبات والحجوزات</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <span className="text-sm text-gray-700">التقارير والمستندات</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <span className="text-sm text-gray-700">جميع البيانات المرتبطة بالحساب</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#babf4d]/10 to-[#4da8bf]/10 rounded-2xl p-5 border-2 border-[#4da8bf]/30 mb-6">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-medium">ملاحظة:</span> إذا كنت تواجه مشكلة معينة، يمكنك التواصل مع فريق الدعم قبل اتخاذ قرار الحذف.
            </p>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onClose}
              className="px-6 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl font-medium transition-all hover:scale-[1.02]"
            >
              إلغاء
            </button>
            <button
              onClick={onConfirm}
              className="relative px-6 py-4 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold transition-all hover:scale-[1.02] overflow-hidden group"
            >
              <span className="relative flex items-center justify-center gap-2">
                <Trash2 className="w-5 h-5" />
                حذف الحساب
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
