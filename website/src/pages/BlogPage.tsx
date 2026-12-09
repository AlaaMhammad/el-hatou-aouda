import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import logoImg from "figma:asset/d2cf8c16e53085989588b62ea0b76e87d70a5b87.png";

export function BlogPage() {
  const posts = [
    {
      slug: 'react-native-development-guide',
      title: 'تطوير تطبيقات الهاتف المحمول باستخدام React Native: دليل شامل من Hoska Dev',
      excerpt: 'اكتشف كيف تبني تطبيقات هاتف محمول احترافية باستخدام React Native مع نصائح وخبرات فريق Hoska Dev في تطوير تطبيقات الأجهزة المحمولة الحديثة.',
      date: '4 مارس 2026',
      readTime: '12 دقيقة',
      category: 'تطوير التطبيقات',
      image: 'https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzcyNTU4ODgyfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      slug: 'ui-ux-best-practices',
      title: 'أفضل ممارسات تصميم واجهات المستخدم (UI/UX) في تطبيقات الأجهزة المحمولة',
      excerpt: 'تعرف على أسرار تصميم واجهات مستخدم جذابة وسهلة الاستخدام من خلال خبرة Hoska Dev في تطوير تطبيقات حائزة على جوائز.',
      date: '3 مارس 2026',
      readTime: '10 دقيقة',
      category: 'تصميم واجهات',
      image: 'https://images.unsplash.com/photo-1719400471588-575b23e27bd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BlciUyMGNvZGluZyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzI1MzQyODh8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      slug: 'ocr-technology-meter-reading',
      title: 'تقنية OCR وتطبيقاتها في قراءة العدادات الذكية: تجربة Hoska Dev',
      excerpt: 'استكشف كيف تستخدم تقنية التعرف البصري على الأحرف (OCR) في تطوير حلول ذكية لقراءة العدادات مع دراسة حالة تطبيق EL HATOU AOUDA.',
      date: '2 مارس 2026',
      readTime: '15 دقيقة',
      category: 'تقنيات متقدمة',
      image: 'https://images.unsplash.com/photo-1767797852518-d3c8bc6088eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHRlY2hub2xvZ3klMjBpbm5vdmF0aW9ufGVufDF8fHx8MTc3MjU4ODU0OXww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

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
      <section className="pt-32 pb-16 px-6 bg-gradient-to-br from-[#2C5F2D] to-[#1f4520]">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
            📝 مدونة تقنية
          </div>
          <h1 className="text-5xl font-bold text-white mb-6">
            مدونة Hoska Dev للتطوير التقني
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            اكتشف أحدث المقالات والنصائح في تطوير تطبيقات الويب والهاتف المحمول من فريق خبراء <strong>Hoska Dev</strong>
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <Link 
                key={index}
                to={`/blog/${post.slug}`}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 group"
              >
                <div className="h-48 overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="inline-block bg-[#2C5F2D]/10 text-[#2C5F2D] px-3 py-1 rounded-full text-xs font-medium mb-3">
                    {post.category}
                  </div>
                  <h2 className="text-xl font-bold text-[#2C3E50] mb-3 leading-tight group-hover:text-[#2C5F2D] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-[#6B7280] mb-4 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-[#6B7280]">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-[#2C3E50] mb-6">
            هل لديك مشروع تطبيق؟
          </h2>
          <p className="text-xl text-[#6B7280] mb-8">
            دع فريق <strong className="text-[#5B7B9C]">Hoska Dev</strong> يساعدك في تحويل فكرتك إلى تطبيق ناجح
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#5B7B9C] text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#4a6a85] transition-all shadow-xl"
            >
              زيارة موقع Hoska Dev
            </a>
            <Link 
              to="/contact"
              className="bg-[#2C5F2D] text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#1f4520] transition-all shadow-xl"
            >
              تواصل معنا
            </Link>
          </div>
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
