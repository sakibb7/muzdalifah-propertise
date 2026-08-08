'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, MessageCircle } from 'lucide-react';
import { navItems } from '@/lib/data';
import icon from "@/public/muzdalifah-icon.png"
import whatsapp from "@/public/whatsapp.png"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-white ${scrolled ? 'shadow-md' : 'border-b border-border'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <Image
                src={icon}
                alt="মুজদালিফাহ প্রপার্টিজ"
                width={48}
                height={48}
                className="h-8 w-auto"
              />
              <div className="hidden sm:block pt-2">
                <span className="text-lg font-bold text-primary leading-tight block">
                  Muzdalifah Properties
                </span>
                <span className="text-xs text-text-secondary tracking-wider capitalize">
                  Building trust, creating values
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 rounded-lg text-[15px] font-medium transition-colors ${pathname === item.href
                    ? 'text-primary bg-primary-light'
                    : 'text-text hover:text-primary hover:bg-primary-light'
                    }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="https://wa.me/+8801629556677"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-primary border border-gray-300 rounded-lg text-sm font-semibold hover:bg-gray-100 transition-colors"
              >
                <Image src={whatsapp} alt="WhatsApp" width={24} height={24} className="h-5 w-auto" />
                WhatsApp
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-text hover:bg-bg-section transition-colors"
              aria-label="মেনু খুলুন"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-out Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setIsOpen(false)}>
          <div className="mobile-menu-overlay absolute inset-0" />
        </div>
      )}
      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-white z-50 transform transition-transform duration-300 ease-in-out lg:hidden shadow-2xl ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <span className="text-lg font-bold text-primary">মেনু</span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-lg hover:bg-bg-section transition-colors"
            aria-label="মেনু বন্ধ করুন"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="flex flex-col p-4 gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-4 py-3 rounded-lg text-[15px] font-medium transition-colors ${pathname === item.href
                ? 'text-primary bg-primary-light'
                : 'text-text hover:text-primary hover:bg-primary-light'
                }`}
            >
              {item.label}
            </Link>
          ))}
          <hr className="my-3 border-border" />
          <a
            href="https://wa.me/+8801629556677"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-hover transition-colors"
          >
            <MessageCircle className="size-4" />
            WhatsApp-এ যোগাযোগ করুন
          </a>
        </nav>
      </div>

      {/* Spacer for fixed header */}
      <div className="h-[72px]" />
    </>
  );
}
