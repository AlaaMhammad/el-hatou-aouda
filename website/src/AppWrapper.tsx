import { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { ForgotPassword } from './components/ForgotPassword';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { HomeScreen } from './components/HomeScreen';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import { BottomNav } from './components/BottomNav';
import { MainHome } from './components/MainHome';

// تحديث أيقونة التطبيق
if (typeof document !== 'undefined') {
  // تحديث عنوان الصفحة
  document.title = 'EL HATOU AOUDA - قراءة العدادات الذكية';
  
  // إزالة الأيقونات لقديمة
  const oldLinks = document.querySelectorAll("link[rel*='icon']");
  oldLinks.forEach(link => link.remove());
  
  // إضافة الأيقونة الجديدة
  const link = document.createElement('link');
  link.rel = 'icon';
  link.href = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="0.9em" font-size="90">📱</text></svg>';
  document.head.appendChild(link);
}

export type ServiceType = 'electricity' | 'water' | 'gas' | 'ac' | 'multiple';

export interface ScanData {
  meterNumber: string;
  reading: number;
  confidence: number;
  timestamp: Date;
  imageUrl?: string;
}

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  meterCount?: number;
  estimatedDuration?: string;
  buildingType?: string;
  specialRequests?: string;
  scanData?: ScanData;
  currentReading?: number;
  previousReading?: number;
  consumption?: number;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'electricity',
    date: '2026-02-25',
    time: '10:00',
    address: 'مجمع النور السكني، حي العليا، الرياض',
    status: 'pending',
    price: 450,
    details: 'قراءة عداد كهرباء - 50 وحدة سكنية',
    meterCount: 50,
    estimatedDuration: '4 ساعات',
    buildingType: 'سكني',
    specialRequests: 'تصوير فوتوغرافي للعدادات',
    currentReading: 45230,
    previousReading: 42180,
    consumption: 3050
  },
  {
    id: '2',
    serviceType: 'water',
    date: '2026-02-20',
    time: '09:00',
    address: 'برج الخليج التجاري، طريق الملك فهد، جدة',
    status: 'completed',
    price: 600,
    details: 'قراءة عدادات مياه - مبنى تجاري',
    meterCount: 80,
    estimatedDuration: '6 ساعات',
    buildingType: 'تجاري',
    currentReading: 12560,
    previousReading: 11840,
    consumption: 720
  },
  {
    id: '3',
    serviceType: 'gas',
    date: '2026-02-28',
    time: '11:00',
    address: 'مجمع الفلل الراقية، حي الملقا، الرياض',
    status: 'pending',
    price: 800,
    details: 'قراءة عدادات غاز - 30 فيلا',
    meterCount: 30,
    estimatedDuration: '5 ساعات',
    buildingType: 'فلل',
    specialRequests: 'فحص سلامة التوصيلات'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@elhatouaoudaservicesgeneraux.site';
const DEMO_PASSWORD = '123456';

export default function AppWrapper() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'login' | 'main-home' | 'meter-home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'help' | 'privacy' | 'terms'>('login');
  const [previousScreen, setPreviousScreen] = useState<string>('login');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      
      // تحديث الاسم إلى "أحمد عايد" إذا كان الحساب التجريبي
      if (parsedUser.email === DEMO_EMAIL) {
        parsedUser.name = 'أحمد عايد';
        localStorage.setItem('user', JSON.stringify(parsedUser));
      }
      
      setUser(parsedUser);
      setIsLoggedIn(true);
      setCurrentScreen('main-home'); // التحويل للصفحة الرئيسية عند تحميل المستخدم المحفوظ
    }

    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // إذا لم توجد طلبات محفوظة، استخدم الطلبات الافتراضية
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    
    // إذا كان الحساب التجريبي، تحميل الطلبات الافتراضية
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
    
    // التحويل للصفحة الرئيسية
    setCurrentScreen('main-home');
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    // تفريغ جميع الطلبات للحساب الجديد
    setOrders([]);
    localStorage.removeItem('orders');
    // التحويل للصفحة الرئيسية
    setCurrentScreen('main-home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    // تحديث بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    // فظ الطلبات في localStorage
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('main-home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('main-home');
    setUser(null);
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    // تسجيل الخروج والعودة للصفحة الرئيسية
    setIsLoggedIn(false);
    setCurrentScreen('main-home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('login')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('login')}
        />
      );
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onNavigate={(screen) => setCurrentScreen(screen as any)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5]" dir="rtl">
      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'main-home' && user && (
          <MainHome 
            user={user}
            onNavigate={setCurrentScreen}
          />
        )}
        
        {currentScreen === 'meter-home' && user && (
          <HomeScreen 
            user={user}
            orders={orders}
            onNavigate={setCurrentScreen}
            onStartScanning={() => setCurrentScreen('service')}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection 
            onSelectService={handleServiceSelect}
            onBack={() => setCurrentScreen('main-home')}
          />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('main-home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory 
            orders={orders}
            onBack={() => setCurrentScreen('main-home')}
          />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user}
            onNavigate={setCurrentScreen}
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo 
            user={user} 
            onBack={() => setCurrentScreen('profile')} 
            onUpdateUser={handleUpdateUser}
          />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation - Show on all screens */}
      <BottomNav 
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        onStartScanning={() => setCurrentScreen('service')}
      />

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}
