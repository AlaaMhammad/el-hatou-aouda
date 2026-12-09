import { User, FileText, CheckCircle, AlertTriangle, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/64a16d2227da2e32d24a4d6a59833e6b2d429cab.png";
import step2Image from "figma:asset/a8f3a983bdcfb2a75f9fe17d5d964bc6ad1852a1.png";
import step3Image from "figma:asset/4602bcb85628901d3a85c1d5ae79c6d968966cf4.png";
import logoImage from "figma:asset/7b8dabff6c493211427869a6ce8d339bde828794.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة الحساب",
      description: "في أسفل التطبيق، اضغط على أيقونة \"حسابي\" (أيقونة المستخدم البيضاء في أقصى اليسار من شريط التنقل السفلي الأخضر) للوصول إلى صفحة الملف الشخصي.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "ابحث عن زر حذف الحساب",
      description: 'قم بالتمرير للأسفل في صفحة الحساب بعد قسم "الدعم والمساعدة" وزر "تسجيل الخروج" الأحمر، ثم اضغط على زر "حذف الحساب" الذي يظهر مع أيقونة سلة المهملات في أسفل الصفحة.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة تحذير بعنوان "تأكيد حذف الحساب" مع أيقونة تنبيه حمراء. اقرأ الرسالة التحذيرية "هل أنت متأكد من رغبتك في حذف حسابك نهائياً؟ سيتم حذف جميع بياناتك ولن تتمكن من استرجاعها". اضغط على زر "حذف الحساب" الأحمر لإتمام العملية، أو "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl" style={{ background: 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 50%, #a5d6a7 100%)' }}>
      {/* Header */}
      <div className="text-white py-16 px-4" style={{ background: 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 30%, #388e3c 50%, #43a047 70%, #4caf50 100%)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <img
            src={logoImage} 
            alt="EL HATOU AOUDA Logo" 
            className="w-64 h-64 mx-auto mb-6 object-contain drop-shadow-2xl"
          />
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl mb-1">EL HATOU AOUDA</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="p-6 rounded-3xl mb-12 flex gap-4" style={{ background: 'linear-gradient(to right, #ffebee, #fce4ec)', borderRight: '4px solid #d32f2f' }}>
          <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#c62828' }} />
          <div>
            <h3 className="text-lg mb-2" style={{ color: '#b71c1c' }}>تحذير هام</h3>
            <p style={{ color: '#c62828' }}>
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك بشكل نهائي من EL HATOU AOUDA ولن تتمكن من استرجاعها.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-shadow" style={{ border: '2px solid transparent', backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #2e7d32, #388e3c, #43a047)', backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box' }}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #2e7d32, #43a047)' }}>
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10" style={{ color: '#2e7d32' }} />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="rounded-3xl p-4 shadow-inner" style={{ background: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)' }}>
                        <img
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 animate-bounce" style={{ color: '#388e3c' }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}