import { useState, useEffect, useRef } from 'react';
import { ScanData } from '../App';

interface ScannerScreenProps {
  onScanComplete: (data: ScanData) => void;
  onCancel: () => void;
}

type ScanStatus = 'idle' | 'detecting' | 'scanning' | 'processing' | 'success' | 'error';

export function ScannerScreen({ onScanComplete, onCancel }: ScannerScreenProps) {
  const [flashEnabled, setFlashEnabled] = useState(false);
  const [scanStatus, setScanStatus] = useState<ScanStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('ضع العداد داخل الإطار');
  const videoRef = useRef<HTMLVideoElement>(null);
  const [manualEntry, setManualEntry] = useState(false);
  const [manualReading, setManualReading] = useState('');

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: 1920, height: 1080 }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setStatusMessage('تعذر الوصول إلى الكاميرا');
      setScanStatus('error');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const simulateScan = () => {
    setScanStatus('detecting');
    setStatusMessage('يتم الكشف عن الأرقام...');
    
    setTimeout(() => {
      setScanStatus('scanning');
      setStatusMessage('جارِ المسح...');
      
      setTimeout(() => {
        setScanStatus('processing');
        setStatusMessage('معالجة البيانات...');
        
        setTimeout(() => {
          setScanStatus('success');
          setStatusMessage('تمت القراءة بنجاح');
          
          setTimeout(() => {
            const mockScanData: ScanData = {
              meterNumber: 'MTR-' + Math.random().toString(36).substring(2, 9).toUpperCase(),
              reading: Math.floor(Math.random() * (50000 - 10000) + 10000),
              confidence: 98,
              timestamp: new Date()
            };
            onScanComplete(mockScanData);
          }, 800);
        }, 1200);
      }, 1500);
    }, 1000);
  };

  const handleManualSubmit = () => {
    if (!manualReading || isNaN(Number(manualReading))) {
      return;
    }

    const mockScanData: ScanData = {
      meterNumber: 'MTR-MANUAL',
      reading: Number(manualReading),
      confidence: 100,
      timestamp: new Date()
    };
    onScanComplete(mockScanData);
  };

  if (manualEntry) {
    return (
      <div className="min-h-screen bg-[#2C3E50] flex flex-col" dir="rtl">
        {/* Header */}
        <div className="p-6 bg-[#1f2937]">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setManualEntry(false)}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all text-white text-sm"
            >
              رجوع
            </button>
            <h2 className="text-lg font-bold text-white">إدخال يدوي</h2>
            <div className="w-16" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="w-full max-w-md">
            <div className="bg-white rounded-3xl p-8 card-soft-shadow">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-2">أدخل القراءة يدوياً</h3>
                <p className="text-[#6B7280] text-sm">في حال تعذر المسح التلقائي</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[#2C3E50] text-sm mb-2 mr-1">رقم القراءة</label>
                  <input
                    type="number"
                    value={manualReading}
                    onChange={(e) => setManualReading(e.target.value)}
                    className="w-full px-6 py-4 bg-[#FAF8F5] border-2 border-[#E8E6E3] rounded-2xl focus:outline-none focus:border-[#2C5F2D] transition-all text-[#2C3E50] text-center text-2xl font-bold placeholder-[#6B7280]/30"
                    placeholder="12345"
                    autoFocus
                  />
                </div>

                <button
                  onClick={handleManualSubmit}
                  disabled={!manualReading || isNaN(Number(manualReading))}
                  className="w-full py-4 bg-[#2C5F2D] text-white rounded-2xl font-bold hover:bg-[#1f4520] transition-all disabled:opacity-50 disabled:cursor-not-allowed card-soft-shadow"
                >
                  تأكيد القراءة
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const statusConfig = {
    idle: { color: '#5B7B9C' },
    detecting: { color: '#2C5F2D' },
    scanning: { color: '#2C5F2D' },
    processing: { color: '#5B7B9C' },
    success: { color: '#10b981' },
    error: { color: '#ef4444' }
  };

  const currentStatus = statusConfig[scanStatus];

  return (
    <div className="min-h-screen bg-black flex flex-col relative overflow-hidden" dir="rtl">
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Header */}
      <div className="relative z-10 p-6 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center justify-between">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-2xl bg-white/90 hover:bg-white transition-all card-soft-shadow text-[#2C3E50] text-sm font-medium"
          >
            إلغاء
          </button>
          
          <div className="text-center">
            <h2 className="text-lg font-bold text-white">قراءة العداد</h2>
          </div>

          <button
            onClick={() => setFlashEnabled(!flashEnabled)}
            className={`px-4 py-2 rounded-2xl transition-all card-soft-shadow text-sm font-medium ${
              flashEnabled ? 'bg-amber-400 text-white' : 'bg-white/90 hover:bg-white text-[#2C3E50]'
            }`}
          >
            {flashEnabled ? 'فلاش' : 'فلاش'}
          </button>
        </div>
      </div>

      {/* Scanning Frame */}
      <div className="relative z-10 flex-1 flex items-center justify-center p-6">
        <div className="relative w-full max-w-md">
          {/* Scan Mask */}
          <div 
            className="relative rounded-3xl overflow-hidden transition-all duration-300"
            style={{
              border: `4px solid ${currentStatus.color}`,
              boxShadow: `0 0 40px ${currentStatus.color}40`
            }}
          >
            {/* Corner Guides */}
            <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-xl"></div>
            <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-xl"></div>
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-xl"></div>
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-xl"></div>

            {/* Scanning Line */}
            {(scanStatus === 'detecting' || scanStatus === 'scanning') && (
              <div className="absolute inset-0 overflow-hidden">
                <div 
                  className="absolute top-0 left-0 right-0 h-1 animate-scan"
                  style={{ backgroundColor: currentStatus.color }}
                ></div>
              </div>
            )}

            {/* Content Area */}
            <div className="aspect-[4/3] bg-black/20 flex items-center justify-center">
              {scanStatus === 'idle' && (
                <div className="text-center p-6">
                  <p className="text-white/90 text-base font-medium">ضع العداد داخل الإطار</p>
                </div>
              )}

              {(scanStatus === 'processing' || scanStatus === 'detecting' || scanStatus === 'scanning') && (
                <div className="text-center">
                  <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-white text-sm">{statusMessage}</p>
                </div>
              )}

              {scanStatus === 'success' && (
                <div className="text-center">
                  <div className="w-20 h-20 bg-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="w-10 h-6 border-b-4 border-l-4 border-white transform rotate-[-45deg] translate-y-[-3px]"></div>
                  </div>
                  <p className="text-white font-bold text-lg">تمت القراءة!</p>
                </div>
              )}
            </div>
          </div>

          {/* Status Message */}
          <div className="mt-6 text-center">
            <div 
              className="inline-flex items-center justify-center px-6 py-3 rounded-2xl card-soft-shadow"
              style={{ backgroundColor: `${currentStatus.color}` }}
            >
              <span className="text-white font-medium">{statusMessage}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="relative z-10 p-6 bg-gradient-to-t from-black/80 to-transparent space-y-3">
        {(scanStatus === 'idle' || scanStatus === 'detecting') && (
          <>
            <button
              onClick={simulateScan}
              className="w-full py-5 bg-[#2C5F2D] text-white rounded-2xl font-bold card-soft-shadow hover:bg-[#1f4520] transition-all"
            >
              ابدأ المسح
            </button>

            <button
              onClick={() => setManualEntry(true)}
              className="w-full py-4 bg-white/90 text-[#2C3E50] rounded-2xl font-medium hover:bg-white transition-all"
            >
              إدخال يدوي
            </button>
          </>
        )}
      </div>

      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); }
          100% { transform: translateY(400px); }
        }
        .animate-scan {
          animation: scan 2s linear infinite;
        }
      `}</style>
    </div>
  );
}