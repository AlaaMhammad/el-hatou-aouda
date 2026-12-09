import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router';
import logoImg from "figma:asset/d2cf8c16e53085989588b62ea0b76e87d70a5b87.png";

export function LandingPage() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5]" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logoImg} alt="EL HATOU AOUDA Logo" className="w-12 h-12" />
              <div>
                <h1 className="font-bold text-[#2C5F2D]">EL HATOU AOUDA</h1>
                <p className="text-xs text-[#6B7280]">قراءة العدادات الذكية</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => scrollToSection('features')}
                className="text-[#2C3E50] hover:text-[#2C5F2D] transition-colors"
              >
                المميزات
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-[#2C3E50] hover:text-[#2C5F2D] transition-colors"
              >
                الخدمات
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')}
                className="text-[#2C3E50] hover:text-[#2C5F2D] transition-colors"
              >
                آراء العملاء
              </button>
              <Link to="/blog" className="text-[#2C3E50] hover:text-[#2C5F2D] transition-colors">
                المدونة
              </Link>
              <Link to="/contact" className="text-[#2C3E50] hover:text-[#2C5F2D] transition-colors">
                تواصل معنا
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
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-[#2C5F2D]/10 text-[#2C5F2D] px-4 py-2 rounded-full text-sm font-medium mb-6">
                ✨ حل ذكي لقراءة العدادات
              </div>
              <h1 className="text-5xl font-bold text-[#2C3E50] mb-6 leading-tight">
                قراءة العدادات أصبحت
                <span className="text-[#2C5F2D]"> أسهل وأسرع</span>
              </h1>
              <p className="text-xl text-[#6B7280] mb-8 leading-relaxed">
                نقدم خدمات قراءة العدادات الذكية باستخدام تقنية OCR المتقدمة للكهرباء والمياه والغاز ومكيفات الهواء. احجز خدمتك الآن واحصل على نتائج دقيقة في وقت قياسي.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/app"
                  className="bg-[#2C5F2D] text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#1f4520] transition-all shadow-xl hover:shadow-2xl"
                >
                  ابدأ الآن مجاناً
                </Link>
                <button 
                  onClick={() => scrollToSection('download')}
                  className="bg-white text-[#2C5F2D] px-8 py-4 rounded-2xl font-bold hover:bg-[#FAF8F5] transition-all shadow-lg"
                >
                  حمّل التطبيق
                </button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div>
                  <div className="text-3xl font-bold text-[#2C5F2D]">5000+</div>
                  <div className="text-sm text-[#6B7280]">عداد تم قراءته</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#2C5F2D]">500+</div>
                  <div className="text-sm text-[#6B7280]">عميل راضٍ</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#2C5F2D]">99%</div>
                  <div className="text-sm text-[#6B7280]">نسبة الدقة</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1763543029709-bb81b7dfc9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGVsZWN0cmljaXR5JTIwbWV0ZXIlMjBkaWdpdGFsfGVufDF8fHx8MTc3MjU4OTQ3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="عداد ذكي"
                  className="w-full h-auto rounded-3xl shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-[#5B7B9C]/20 rounded-full blur-3xl"></div>
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-[#2C5F2D]/20 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#2C3E50] mb-4">
              لماذا تختار EL HATOU AOUDA؟
            </h2>
            <p className="text-xl text-[#6B7280]">
              نقدم حلولاً متقدمة لجميع احتياجات قراءة العدادات
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'تقنية OCR المتقدمة',
                description: 'نستخدم أحدث تقنيات التعرف البصري على الأحرف (OCR) لقراءة العدادات بدقة عالية تصل إلى 99%.',
                img: 'https://images.unsplash.com/photo-1767797852518-d3c8bc6088eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHRlY2hub2xvZ3klMjBpbm5vdmF0aW9ufGVufDF8fHx8MTc3MjU4ODU0OXww&ixlib=rb-4.1.0&q=80&w=1080'
              },
              {
                title: 'سرعة في الإنجاز',
                description: 'نوفر خدمة سريعة وفعالة تتيح لك الحصول على قراءات دقيقة للعدادات في وقت قياسي.',
                img: 'https://images.unsplash.com/photo-1719400471588-575b23e27bd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BlciUyMGNvZGluZyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzI1MzQyODh8MA&ixlib=rb-4.1.0&q=80&w=1080'
              },
              {
                title: 'فريق محترف',
                description: 'فريق عمل مدرب ومؤهل لتقديم أفضل الخدمات وضمان رضا العملاء بنسبة 100%.',
                img: 'https://images.unsplash.com/photo-1739298061740-5ed03045b280?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG1lZXRpbmd8ZW58MXx8fHwxNzcyNTgzODE2fDA&ixlib=rb-4.1.0&q=80&w=1080'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-[#FAF8F5] rounded-3xl p-8 hover:shadow-xl transition-all group">
                <div className="w-full h-48 mb-6 overflow-hidden rounded-2xl">
                  <ImageWithFallback
                    src={feature.img}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">{feature.title}</h3>
                <p className="text-[#6B7280] leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#2C3E50] mb-4">
              خدماتنا المتنوعة
            </h2>
            <p className="text-xl text-[#6B7280]">
              نقدم خدمات قراءة عدادات شاملة لجميع أنواع المرافق
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'عداد الكهرباء', price: '450 ريال', count: '50 عداد', icon: '⚡' },
              { name: 'عداد المياه', price: '600 ريال', count: '80 عداد', icon: '💧' },
              { name: 'عداد الاز', price: '800 ريال', count: '30 عداد', icon: '🔥' },
              { name: 'مكيفات الهواء', price: '1200 ريال', count: '100 جهاز', icon: '❄️' },
              { name: 'جميع العدادات', price: '1500 ريال', count: 'متعدد', icon: '📊' }
            ].map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-[#2C5F2D]"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-2">{service.name}</h3>
                <p className="text-[#6B7280] mb-4">{service.count}</p>
                <div className="text-3xl font-bold text-[#2C5F2D] mb-6">{service.price}</div>
                <Link 
                  to="/app"
                  className="block text-center bg-[#2C5F2D] text-white py-3 rounded-2xl font-bold hover:bg-[#1f4520] transition-all"
                >
                  احجز الآن
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#2C3E50] mb-4">
              آراء عملائنا
            </h2>
            <p className="text-xl text-[#6B7280]">
              ماذا يقول عملاؤنا عن خدماتنا
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'محمد العتيبي',
                role: 'مدير مجمع سكني',
                text: 'خدمة ممتازة وسريعة! استطاعوا قراءة جميع عدادات المجمع السكني في وقت قياسي بدقة عالية. أنصح بهم بشدة.',
                rating: 5
              },
              {
                name: 'فاطمة الدوسري',
                role: 'صاحبة مبنى تجاري',
                text: 'تقنية OCR التي يستخدمونها رائعة جداً. توفر الوقت والجهد وتضمن دقة القراءات. سأستمر في التعامل معهم.',
                rating: 5
              },
              {
                name: 'خالد السعيد',
                role: 'مالك فلل',
                text: 'فريق محترف ومتعاون. يقدمون تقارير مفصلة وواضحة بعد كل زيارة. الأسعار معقولة مقارنة بالجودة المقدمة.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-[#FAF8F5] rounded-3xl p-8 relative">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-2xl">⭐</span>
                  ))}
                </div>
                <p className="text-[#2C3E50] mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#2C5F2D]/20 flex items-center justify-center text-[#2C5F2D] font-bold text-xl">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-[#2C3E50]">{testimonial.name}</div>
                    <div className="text-sm text-[#6B7280]">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 bg-gradient-to-br from-[#2C5F2D] to-[#1f4520]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            حمّل التطبيق الآن
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            احصل على تجربة أفضل مع تطبيقنا على الهاتف المحمول. متاح الآن على iOS و Android
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <button className="bg-white text-[#2C5F2D] px-8 py-4 rounded-2xl font-bold hover:bg-[#FAF8F5] transition-all shadow-xl flex items-center gap-3">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              App Store
            </button>
            <button className="bg-white text-[#2C5F2D] px-8 py-4 rounded-2xl font-bold hover:bg-[#FAF8F5] transition-all shadow-xl flex items-center gap-3">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
              </svg>
              Google Play
            </button>
          </div>
          
          <div className="inline-block bg-white/10 backdrop-blur-md px-6 py-3 rounded-full text-white">
            أو <Link to="/app" className="underline font-bold">استخدم التطبيق عبر الويب</Link>
          </div>
        </div>
      </section>

      {/* Hoska Dev Section */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-[#5B7B9C]/10 text-[#5B7B9C] px-4 py-2 rounded-full text-sm font-medium mb-6">
                🚀 Powered by Hoska Dev
              </div>
              <h2 className="text-4xl font-bold text-[#2C3E50] mb-6">
                تم تطويره بواسطة <span className="text-[#5B7B9C]">Hoska Dev</span>
              </h2>
              <p className="text-xl text-[#6B7280] mb-6 leading-relaxed">
                <strong>Hoska Dev</strong> هي شركة رائدة في تطوير تطبيقات الويب والهاتف الحمول، متخصصة في بناء حلول برمجية مبتكرة تلبي احتياجات الأعمال الحديثة.
              </p>
              <p className="text-lg text-[#6B7280] mb-8 leading-relaxed">
                نفخر بتقديم تطبيق EL HATOU AOUDA كمثال على التزامنا بالابتكار والجودة في كل مشروع نقوم به.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#5B7B9C] text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#4a6a85] transition-all shadow-xl"
                >
                  زيارة موقع Hoska Dev
                </a>
                <Link 
                  to="/blog"
                  className="bg-white text-[#5B7B9C] px-8 py-4 rounded-2xl font-bold hover:bg-[#FAF8F5] transition-all shadow-lg border-2 border-[#5B7B9C]"
                >
                  اقرأ مدونتنا
                </Link>
              </div>
              
              <div className="flex gap-4">
                <a 
                  href="https://twitter.com/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-xl flex items-center justify-center hover:bg-[#5B7B9C] hover:text-white transition-all shadow-lg group"
                  aria-label="Twitter"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a 
                  href="https://linkedin.com/company/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-xl flex items-center justify-center hover:bg-[#5B7B9C] hover:text-white transition-all shadow-lg group"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a 
                  href="https://github.com/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-xl flex items-center justify-center hover:bg-[#5B7B9C] hover:text-white transition-all shadow-lg group"
                  aria-label="GitHub"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1651666176094-2bef8442db12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzI1NTAyNTN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Hoska Dev Office"
                className="w-full h-auto rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C3E50] text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logoImg} alt="Logo" className="w-10 h-10" />
                <div>
                  <h3 className="font-bold">EL HATOU AOUDA</h3>
                  <p className="text-xs text-white/70">قراءة العدادات الذكية</p>
                </div>
              </div>
              <p className="text-white/70 text-sm">
                نقدم خدمات قراءة العدادات الذكية باستخدام أحدث التقنيات
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => scrollToSection('features')} className="text-white/70 hover:text-white transition-colors">المميزات</button></li>
                <li><button onClick={() => scrollToSection('services')} className="text-white/70 hover:text-white transition-colors">الخدمات</button></li>
                <li><Link to="/blog" className="text-white/70 hover:text-white transition-colors">المدونة</Link></li>
                <li><Link to="/contact" className="text-white/70 hover:text-white transition-colors">تواصل معنا</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">الخدمات</h4>
              <ul className="space-y-2 text-sm">
                <li className="text-white/70">قراءة عدادات الكهرباء</li>
                <li className="text-white/70">قراءة عدادات المياه</li>
                <li className="text-white/70">قراءة عدادات الغاز</li>
                <li className="text-white/70">قراءة مكيفات الهواء</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-sm">
                <li className="text-white/70">support@elhatouaoudaservicesgeneraux.site</li>
                <li className="text-white/70">+966 12 345 6789</li>
                <li className="text-white/70">المملكة العربية السعودية</li>
                <li>
                  <a 
                    href="https://elhatouaoudaservicesgeneraux.site" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    www.elhatouaoudaservicesgeneraux.site
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 text-center">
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
        </div>
      </footer>
    </div>
  );
}