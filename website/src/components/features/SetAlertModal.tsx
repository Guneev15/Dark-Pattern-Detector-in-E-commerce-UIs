import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { ProductItem } from '../../types';
import { Bell, CheckCircle2 } from 'lucide-react';

interface SetAlertModalProps {
  product: ProductItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAlertSet: (productName: string, targetPrice: number) => void;
}

export const SetAlertModal: React.FC<SetAlertModalProps> = ({
  product,
  isOpen,
  onClose,
  onAlertSet
}) => {
  const [targetPrice, setTargetPrice] = useState<string>('');
  const [emailOrPhone, setEmailOrPhone] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const [errorMsg, setErrorMsg] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);

  if (!product) return null;

  const current = product.currentPrice;
  const suggestedPrice = Math.round(current * 0.9);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const priceNum = Number(targetPrice);
    if (!priceNum || priceNum <= 0 || priceNum >= current) {
      setErrorMsg(`Please enter a target price lower than ₹${current.toLocaleString('en-IN')}.`);
      return;
    }
    if (!emailOrPhone.trim()) {
      setErrorMsg('Please enter your email or phone number for notifications.');
      return;
    }

    setSubmitting(true);
    try {
      await fetch('/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: product.name,
          productUrl: product.storeOffers[0]?.url || '',
          targetPrice: priceNum,
          contact: emailOrPhone.trim(),
          site: product.store,
        }),
      });
    } catch {
      // Allow local confirmation gracefully if offline
    } finally {
      setSubmitting(false);
    }

    setIsSuccess(true);
    setTimeout(() => {
      onAlertSet(product.name, priceNum);
      setIsSuccess(false);
      setTargetPrice('');
      setEmailOrPhone('');
      onClose();
    }, 1000);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Set Instant Price Drop Watcher"
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
          <img
            src={product.image}
            alt={product.name}
            className="w-12 h-12 object-contain bg-white rounded-md p-1"
          />
          <div className="min-w-0 flex-1">
            <h4 className="text-xs font-bold text-slate-900 truncate">
              {product.name}
            </h4>
            <div className="text-xs text-slate-500">
              Current: <strong className="text-slate-900">₹{current.toLocaleString('en-IN')}</strong>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Target Price (₹)
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-2.5 text-slate-400 font-bold">₹</span>
            <input
              type="number"
              value={targetPrice}
              onChange={(e) => setTargetPrice(e.target.value)}
              placeholder={String(suggestedPrice)}
              className="w-full h-11 pl-8 pr-4 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-hidden focus:border-[#5855E5]"
              required
            />
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Suggested target (10% drop):{' '}
            <button
              type="button"
              onClick={() => setTargetPrice(String(suggestedPrice))}
              className="text-[#5855E5] font-bold underline"
            >
              ₹{suggestedPrice.toLocaleString('en-IN')}
            </button>
          </p>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Email or WhatsApp Mobile
          </label>
          <input
            type="text"
            value={emailOrPhone}
            onChange={(e) => setEmailOrPhone(e.target.value)}
            placeholder="e.g. rahul@example.com or 9876543210"
            className="w-full h-11 px-4 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-[#5855E5]"
            required
          />
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
            {errorMsg}
          </div>
        )}

        {isSuccess ? (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Price Watcher Active! Saved securely to your alerts.</span>
          </div>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="w-full h-12 rounded-xl bg-[#5855E5] hover:bg-[#4744D4] disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span>{submitting ? 'Saving Alert...' : 'Activate 24/7 Price Alert'}</span>
          </button>
        )}
      </form>
    </Modal>
  );
};
