'use client';

import { useState, useEffect, useCallback } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import data from '@/data/content.json';

const { registerModal: m } = data;

export default function RegisterModal() {
  const [open, setOpen]           = useState(false);
  const [name, setName]           = useState('');
  const [phone, setPhone]         = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener('openRegisterModal', handler);
    return () => window.removeEventListener('openRegisterModal', handler);
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') handleClose(); };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleClose = useCallback(() => {
    setOpen(false);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setPhone('');
      setError('');
    }, 300);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (phone.replace(/\D/g, '').length < 10) {
      setError(m.phoneError);
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="relative bg-[#0f1f36] border border-white/10 rounded-3xl w-full max-w-md shadow-2xl shadow-black/60 animate-fadeInUp"
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="p-6 sm:p-8">
          {!submitted ? (
            <>
              <div className="text-center mb-7">
                <span className="inline-block bg-[#F58A1F]/10 border border-[#F58A1F]/20 rounded-full px-4 py-1.5 text-[#F58A1F] text-xs font-semibold mb-4">
                  {m.badge}
                </span>
                <h2 id="modal-title" className="text-2xl sm:text-3xl font-black text-white leading-tight">
                  {m.heading}
                  <br />{m.headingHighlight}
                </h2>
                <p className="text-gray-400 text-sm mt-2">{m.subtext}</p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-gray-400 uppercase tracking-widest font-semibold">
                    {m.nameLabel} <span className="text-[#F58A1F]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={m.namePlaceholder}
                    className="bg-[#0b1628] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#F58A1F]/60 focus:ring-1 focus:ring-[#F58A1F]/20 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-gray-400 uppercase tracking-widest font-semibold">
                    {m.phoneLabel} <span className="text-[#F58A1F]">*</span>
                  </label>
                  <div className="flex">
                    <span className="bg-[#0b1628] border border-r-0 border-white/10 rounded-l-xl px-3 text-gray-400 text-sm flex items-center select-none">
                      {m.phonePrefix}
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder={m.phonePlaceholder}
                      className="flex-1 bg-[#0b1628] border border-white/10 rounded-r-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#F58A1F]/60 focus:ring-1 focus:ring-[#F58A1F]/20 transition-all"
                    />
                  </div>
                  {error && <p className="text-red-400 text-xs mt-0.5">{error}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading || !name.trim() || phone.length < 10}
                  className="btn-shimmer text-white font-bold py-4 rounded-xl text-base mt-1 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#F58A1F]/30 transition-all duration-300 disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      {m.loadingLabel}
                    </>
                  ) : (
                    m.submitLabel
                  )}
                </button>

                <p className="text-center text-gray-600 text-xs">{m.trustLine}</p>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-500/15 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 size={32} className="text-green-400" />
              </div>

              <h2 className="text-2xl font-black text-white mb-2">{m.success.heading}</h2>
              <p className="text-gray-300 text-sm leading-relaxed mb-5">
                Welcome, <strong className="text-white">{name}</strong>!<br />
                {m.success.message.replace('WhatsApp', `WhatsApp (+91 ${phone})`)}
              </p>

              <div className="bg-[#F58A1F]/8 border border-[#F58A1F]/20 rounded-2xl p-4 mb-6 text-left">
                <p className="text-[#F58A1F] text-sm font-semibold mb-2">{m.success.nextStepsTitle}</p>
                <ul className="text-[#F58A1F]/80 text-xs space-y-1.5">
                  {m.success.nextSteps.map((step, i) => (
                    <li key={i}>✓ {step}</li>
                  ))}
                </ul>
              </div>

              <button
                onClick={handleClose}
                className="btn-shimmer text-white font-bold px-8 py-3.5 rounded-xl hover:scale-105 hover:shadow-lg hover:shadow-[#F58A1F]/30 transition-all duration-300"
              >
                {m.success.closeLabel}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
