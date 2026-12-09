import { useState } from 'react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import logoImg from "figma:asset/d2cf8c16e53085989588b62ea0b76e87d70a5b87.png";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // هنا يمكن إرسال البيانات إلى API
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5]" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <img src={logoImg} alt="EL HATOU AOUDA Logo" className="w-12 h-12" />
              <div>
                <h1 className="font-bold text-[#2C5F2D]">EL HATOU AOUDA</h1>
                <p className="text-xs text-[#6B7280]">قراءة العدادات الذكية</p>
              </div>
            </Link>
            
            <div className="flex items-center gap-6">
              <Link to="/" className="text-[#2C3E50] hover:text-[#2C5F2D] transition-colors">
                الرئيسية
              </Link>
              <Link to="/blog" className="text-[#2C3E50] hover:text-[#2C5F2D] transition-colors">
                المدونة
              </Link>
              <Link 
                to="/app"
                className="bg-[#2C5F2D] text-white px-6 py-2 rounded-2xl hover:bg-[#1f4520] transition-all"
              >
                دخول التطبيق
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 bg-gradient-to-br from-[#2C5F2D] to-[#1f4520]">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
            💬 نحن هنا لمساعدتك
          </div>
          <h1 className="text-5xl font-bold text-white mb-6">
            تواصل معنا
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            لديك سؤال أو استفسار؟ فريقنا جاهز للرد على جميع استفساراتك ومساعدتك في أي وقت
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h2 className="text-3xl font-bold text-[#2C3E50] mb-6">أرسل لنا رسالة</h2>
              
              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border-2 border-green-200 rounded-2xl">
                  <p className="text-green-800 font-medium">✓ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-[#2C3E50] mb-2">
                    الاسم الكامل *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 bg-[#FAF8F5] border-2 border-[#E8E6E3] rounded-2xl focus:outline-none focus:border-[#2C5F2D] transition-all text-[#2C3E50]"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#2C3E50] mb-2">
                    البريد الإلكتروني *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 bg-[#FAF8F5] border-2 border-[#E8E6E3] rounded-2xl focus:outline-none focus:border-[#2C5F2D] transition-all text-[#2C3E50]"
                    placeholder="example@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#2C3E50] mb-2">
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-4 bg-[#FAF8F5] border-2 border-[#E8E6E3] rounded-2xl focus:outline-none focus:border-[#2C5F2D] transition-all text-[#2C3E50]"
                    placeholder="+966 XX XXX XXXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#2C3E50] mb-2">
                    الموضوع *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 bg-[#FAF8F5] border-2 border-[#E8E6E3] rounded-2xl focus:outline-none focus:border-[#2C5F2D] transition-all text-[#2C3E50]"
                  >
                    <option value="">اختر الموضوع</option>
                    <option value="general">استفسار عام</option>
                    <option value="service">طلب خدمة</option>
                    <option value="support">دعم فني</option>
                    <option value="partnership">شراكة تجارية</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#2C3E50] mb-2">
                    الرسالة *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-4 bg-[#FAF8F5] border-2 border-[#E8E6E3] rounded-2xl focus:outline-none focus:border-[#2C5F2D] transition-all text-[#2C3E50] resize-none"
                    placeholder="اكتب رسالتك هنا..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#2C5F2D] text-white rounded-2xl font-bold hover:bg-[#1f4520] transition-all shadow-xl"
                >
                  إرسال الرسالة
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-white rounded-3xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-6">معلومات الاتصال</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#2C5F2D]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2C3E50] mb-1">البريد الإلكتروني</h4>
                      <a href="mailto:support@elhatouaoudaservicesgeneraux.site" className="text-[#6B7280] hover:text-[#2C5F2D] transition-colors">
                        support@elhatouaoudaservicesgeneraux.site
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#2C5F2D]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2C3E50] mb-1">الهاتف</h4>
                      <p className="text-[#6B7280]">+966 12 345 6789</p>
                      <p className="text-sm text-[#6B7280] mt-1">السبت - الخميس: 8:00 ص - 8:00 م</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#2C5F2D]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2C3E50] mb-1">العنوان</h4>
                      <p className="text-[#6B7280]">المملكة العربية السعودية</p>
                      <p className="text-[#6B7280]">الرياض، حي العليا</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#2C5F2D]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#2C5F2D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2C3E50] mb-1">الموقع الإلكتروني</h4>
                      <a href="https://elhatouaoudaservicesgeneraux.site" target="_blank" rel="noopener noreferrer" className="text-[#6B7280] hover:text-[#2C5F2D] transition-colors">
                        www.elhatouaoudaservicesgeneraux.site
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hoska Dev Section */}
              <div className="bg-gradient-to-br from-[#5B7B9C] to-[#4a6a85] rounded-3xl p-8 shadow-xl text-white">
                <h3 className="text-2xl font-bold mb-4">تم التطوير بواسطة Hoska Dev</h3>
                <p className="mb-6 text-white/90">
                  <strong>Hoska Dev</strong> هي شركة رائدة في تطوير تطبيقات الويب والهاتف المحمول. نحن متخصصون في بناء حلول برمجية مبتكرة تلبي احتياجات الأعمال الحديثة.
                </p>
                <div className="space-y-3">
                  <a 
                    href="https://hoskadev.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block w-full text-center bg-white text-[#5B7B9C] py-3 rounded-xl font-bold hover:bg-[#FAF8F5] transition-all"
                  >
                    زيارة موقع Hoska Dev
                  </a>
                  <div className="flex gap-3">
                    <a 
                      href="https://twitter.com/hoskadev" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex-1 text-center bg-white/10 backdrop-blur-md py-3 rounded-xl hover:bg-white/20 transition-all"
                      aria-label="Twitter"
                    >
                      Twitter
                    </a>
                    <a 
                      href="https://linkedin.com/company/hoskadev" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex-1 text-center bg-white/10 backdrop-blur-md py-3 rounded-xl hover:bg-white/20 transition-all"
                      aria-label="LinkedIn"
                    >
                      LinkedIn
                    </a>
                    <a 
                      href="https://github.com/hoskadev" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex-1 text-center bg-white/10 backdrop-blur-md py-3 rounded-xl hover:bg-white/20 transition-all"
                      aria-label="GitHub"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-white rounded-3xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">روابط سريعة</h3>
                <div className="space-y-3">
                  <Link to="/" className="block text-[#6B7280] hover:text-[#2C5F2D] transition-colors">
                    → الصفحة الرئيسية
                  </Link>
                  <Link to="/blog" className="block text-[#6B7280] hover:text-[#2C5F2D] transition-colors">
                    → المدونة
                  </Link>
                  <Link to="/app" className="block text-[#6B7280] hover:text-[#2C5F2D] transition-colors">
                    → دخول التطبيق
                  </Link>
                  <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="block text-[#6B7280] hover:text-[#2C5F2D] transition-colors">
                    → موقع Hoska Dev
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-[#2C3E50] mb-6">
            جرّب تطبيقنا الآن
          </h2>
          <p className="text-xl text-[#6B7280] mb-8">
            احجز خدمة قراءة العدادات بكل سهولة من خلال تطبيقنا الذكي
          </p>
          <Link 
            to="/app"
            className="inline-block bg-[#2C5F2D] text-white px-12 py-4 rounded-2xl font-bold hover:bg-[#1f4520] transition-all shadow-xl text-lg"
          >
            دخول التطبيق
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C3E50] text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-white/70 text-sm mb-2">
            © 2026 EL HATOU AOUDA. جميع الحقوق محفوظة.
          </p>
          <p className="text-white/50 text-xs">
            تم التطوير بواسطة{' '}
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#5B7B9C] hover:text-[#7a9bc4] transition-colors font-medium"
            >
              Hoska Dev
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
