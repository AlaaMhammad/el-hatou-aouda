import { Order } from '../App';

interface OrderHistoryProps {
  orders: Order[];
  onBack: () => void;
}

export function OrderHistory({ orders, onBack }: OrderHistoryProps) {
  const serviceNames = {
    electricity: 'كهرباء',
    water: 'مياه',
    gas: 'غاز',
    ac: 'تكييف',
    multiple: 'متعدد'
  };

  const statusConfig = {
    pending: { label: 'قيد الانتظار', color: '#5B7B9C', bg: '#5B7B9C15' },
    'in-progress': { label: 'جارٍ التنفيذ', color: '#f59e0b', bg: '#f59e0b15' },
    completed: { label: 'مكتمل', color: '#10b981', bg: '#10b98115' },
    cancelled: { label: 'ملغي', color: '#ef4444', bg: '#ef444415' }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-white p-6 card-soft-shadow sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="px-4 py-2 bg-[#E8E6E3] hover:bg-[#d0cec9] rounded-xl text-[#2C3E50] text-sm font-medium transition-all"
          >
            رجوع
          </button>
          <div>
            <h1 className="text-xl font-bold text-[#2C3E50]">سجل الطلبات</h1>
            <p className="text-sm text-[#6B7280]">جميع طلباتك السابقة</p>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="p-4 space-y-4">
        {orders.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-[#E8E6E3] rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="text-4xl text-[#6B7280]">📋</div>
            </div>
            <h3 className="text-lg font-bold text-[#2C3E50] mb-2">لا توجد طلبات</h3>
            <p className="text-[#6B7280]">ابدأ بإنشاء طلب جديد</p>
          </div>
        ) : (
          orders.map((order) => {
            const status = statusConfig[order.status];
            
            return (
              <div
                key={order.id}
                className="bg-white rounded-3xl p-6 card-soft-shadow"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#2C3E50] mb-1">
                      {serviceNames[order.serviceType]}
                    </h3>
                    <p className="text-sm text-[#6B7280]">رقم الطلب: {order.id}</p>
                  </div>
                  <div 
                    className="px-3 py-1.5 rounded-full text-xs font-medium"
                    style={{ backgroundColor: status.bg, color: status.color }}
                  >
                    {status.label}
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-2 h-2 rounded-full bg-[#2C5F2D] mt-1.5"></div>
                    <div className="flex-1">
                      <div className="text-xs text-[#6B7280] mb-1">العنوان</div>
                      <div className="text-sm text-[#2C3E50]">{order.address}</div>
                    </div>
                  </div>

                  {order.details && (
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-2 h-2 rounded-full bg-[#5B7B9C] mt-1.5"></div>
                      <div className="flex-1">
                        <div className="text-xs text-[#6B7280] mb-1">التفاصيل</div>
                        <div className="text-sm text-[#2C3E50]">{order.details}</div>
                      </div>
                    </div>
                  )}

                  {order.consumption && (
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-2 h-2 rounded-full bg-[#2C5F2D] mt-1.5"></div>
                      <div className="flex-1">
                        <div className="text-xs text-[#6B7280] mb-1">الاستهلاك</div>
                        <div className="text-sm text-[#2C3E50]">
                          {order.consumption.toLocaleString('ar-SA')} وحدة
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t-2 border-[#E8E6E3]">
                  <div>
                    <div className="text-xs text-[#6B7280] mb-1">التاريخ</div>
                    <div className="text-sm font-medium text-[#2C3E50]">
                      {order.date} - {order.time}
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-[#6B7280] mb-1">المبلغ</div>
                    <div className="text-lg font-bold text-[#2C5F2D]">
                      {order.price} ر.س
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}