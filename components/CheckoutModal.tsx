
import React, { useState } from 'react';
import { X, CreditCard, ShieldCheck, Truck, Loader2, CheckCircle } from 'lucide-react';
import { Product } from '../types';

interface CheckoutModalProps {
  product: Product;
  onClose: () => void;
  theme: any;
  lang: 'vi' | 'en';
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ product, onClose, theme, lang }) => {
  const [step, setStep] = useState<'info' | 'processing' | 'success'>('info');

  const handlePayment = () => {
    setStep('processing');
    // Mô phỏng gọi API thanh toán và API Sàn (Shopee/Amazon/Lazada)
    setTimeout(() => {
      setStep('success');
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className={`w-full max-w-2xl overflow-hidden shadow-2xl transition-all duration-500 
        ${theme.card} ${step === 'success' ? 'scale-105' : 'scale-100'}`}>
        
        <div className="flex justify-between items-center p-6 border-b border-slate-100/10">
          <h3 className="text-xl font-black">{lang === 'vi' ? 'Thanh Toán Trực Tiếp' : 'Direct Checkout'}</h3>
          <button onClick={onClose} className="opacity-40 hover:opacity-100"><X size={24} /></button>
        </div>

        <div className="p-8">
          {step === 'info' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="aspect-square rounded-2xl overflow-hidden border border-slate-100/10">
                   <img src={product.image} className="w-full h-full object-cover" />
                </div>
                <div>
                   <span className={theme.badge}>{product.platform} Official</span>
                   <h4 className="text-lg font-bold mt-2">{product.name}</h4>
                   <p className="text-2xl font-black mt-2">{product.currency === 'VND' ? `${product.price.toLocaleString()}đ` : `$${product.price}`}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-4 bg-slate-500/5 rounded-2xl border border-slate-500/10">
                   <div className="flex items-center gap-3 mb-4">
                      <Truck size={18} className="text-indigo-500" />
                      <span className="text-xs font-bold">{lang === 'vi' ? 'Vận chuyển bởi' : 'Fulfilled by'} {product.platform}</span>
                   </div>
                   <p className="text-[10px] opacity-60 uppercase font-bold tracking-widest">{lang === 'vi' ? 'Dự kiến giao hàng' : 'Est. Delivery'}</p>
                   <p className="text-sm font-bold">3 - 5 {lang === 'vi' ? 'ngày' : 'days'}</p>
                </div>

                <div className="space-y-3">
                   <button 
                    onClick={handlePayment}
                    className={`w-full py-4 flex items-center justify-center gap-3 ${theme.button}`}>
                      <CreditCard size={18} /> {lang === 'vi' ? 'Thanh toán ngay' : 'Pay Now'}
                   </button>
                   <div className="flex items-center justify-center gap-2 opacity-40 text-[10px] font-bold">
                      <ShieldCheck size={14} /> SECURE 256-BIT ENCRYPTION
                   </div>
                </div>
              </div>
            </div>
          )}

          {step === 'processing' && (
            <div className="py-20 flex flex-col items-center justify-center text-center">
               <Loader2 size={60} className="animate-spin text-indigo-500 mb-6" />
               <h4 className="text-2xl font-black mb-2">{lang === 'vi' ? 'Đang xử lý giao dịch' : 'Processing Transaction'}</h4>
               <p className="opacity-60 max-w-xs">{lang === 'vi' ? 'Chúng tôi đang kết nối trực tiếp tới API của' : 'Connecting to official API of'} {product.platform}...</p>
            </div>
          )}

          {step === 'success' && (
            <div className="py-20 flex flex-col items-center justify-center text-center animate-in zoom-in-95">
               <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-white mb-6 shadow-xl shadow-emerald-500/20">
                  <CheckCircle size={40} />
               </div>
               <h4 className="text-3xl font-black mb-2">{lang === 'vi' ? 'Đặt hàng thành công!' : 'Order Placed!'}</h4>
               <p className="opacity-60 mb-8">{lang === 'vi' ? 'Đơn hàng của bạn đã được sàn xử lý.' : 'Your order is being processed by the marketplace.'}</p>
               <button onClick={onClose} className={theme.button}>{lang === 'vi' ? 'Tiếp tục mua sắm' : 'Continue Shopping'}</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
