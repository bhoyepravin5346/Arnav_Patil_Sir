'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import data from '@/data/content.json';

const { navbar } = data;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openModal = () => window.dispatchEvent(new CustomEvent('openRegisterModal'));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0b1628]/95 backdrop-blur-md shadow-lg shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[70px]">
          {/* Logo with Image */}
          <a href="#" className="flex items-center gap-2 group">
            {/* Logo Image */}
            <div className="relative w-16 h-16">
              <Image
                src="/logo/arnavpatil_logo.png"
                alt={navbar.logoName}
                width={64}
                height={64}
                className="rounded-lg object-cover group-hover:scale-105 transition-transform"
              />
            </div>
          </a>

          {/* Desktop CTA */}
          <button
            type="button"
            onClick={openModal}
            className="hidden sm:inline-flex items-center gap-1.5 btn-shimmer text-white font-semibold px-5 py-2.5 rounded-full text-sm hover:scale-105 hover:shadow-lg hover:shadow-[#F58A1F]/30 transition-transform duration-300"
          >
            {navbar.cta}
          </button>

          {/* Mobile hamburger */}
          <button
            className="sm:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`sm:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#0f1f36] border-t border-white/5 px-4 py-4 flex flex-col gap-2">
          <button
            type="button"
            className="block w-full text-center btn-shimmer text-white font-semibold px-5 py-3 rounded-xl text-sm hover:shadow-lg hover:shadow-[#F58A1F]/30 transition-all"
            onClick={() => { setIsOpen(false); openModal(); }}
          >
            {navbar.cta}
          </button>
          <p className="text-center text-gray-500 text-xs mt-1">100% Free • No credit card</p>
        </div>
      </div>
    </header>
  );
}