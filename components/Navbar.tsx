'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLang } from '@/lib/LangContext'
import { CLINIC } from '@/lib/constants'

const navLinks = [
  { href: '/', label: { en: 'Home', bm: 'Utama' } },
  { href: '/services', label: { en: 'Services', bm: 'Perkhidmatan' } },
  { href: '/about', label: { en: 'About', bm: 'Tentang Kami' } },
  { href: '/reviews', label: { en: 'Reviews', bm: 'Ulasan' } },
  { href: '/location', label: { en: 'Location', bm: 'Lokasi' } },
  { href: '/contact', label: { en: 'Contact', bm: 'Hubungi' } },
]

export default function Navbar() {
  const { lang, toggleLang, t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream-100/95 backdrop-blur-md shadow-sm border-b border-gold-300/30'
          : 'bg-cream-100/80 backdrop-blur-sm'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Klinik Mutiara Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-lg sm:text-xl font-semibold text-deep tracking-wide">
              {CLINIC.name}
            </span>
            <span className="block text-[10px] sm:text-xs text-gold-500 tracking-[2px] uppercase">
              Est. {CLINIC.established}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate hover:text-teal-500 transition-colors duration-200 tracking-wide"
            >
              {t(link.label)}
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Language Toggle */}
          <button
            onClick={toggleLang}
            className="hidden sm:flex items-center gap-1.5 text-xs font-semibold tracking-widest px-3 py-1.5 rounded-full border border-gold-400/50 text-gold-600 hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-all duration-200"
          >
            {lang === 'en' ? 'BM' : 'EN'}
          </button>

          {/* Book Button */}
          <a
            href={`https://wa.me/${CLINIC.phone.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white text-sm font-semibold px-5 py-2.5 rounded transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <span>📅</span>
            <span>{t({ en: 'Book Appointment', bm: 'Buat Temujanji' })}</span>
          </a>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 w-8 h-8 items-center justify-center"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-0.5 bg-deep transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`}
            />
            <span
              className={`block w-5 h-0.5 bg-deep transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`block w-5 h-0.5 bg-deep transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        } bg-cream-100 border-t border-gold-300/30`}
      >
        <div className="px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 px-4 text-sm font-medium text-slate hover:text-teal-500 hover:bg-teal-50/50 rounded-lg transition-colors"
            >
              {t(link.label)}
            </Link>
          ))}
          <div className="pt-3 pb-1 flex gap-3">
            <button
              onClick={toggleLang}
              className="flex-1 text-center text-xs font-semibold tracking-widest py-2.5 rounded border border-gold-400/50 text-gold-600 hover:bg-gold-500 hover:text-white transition-all"
            >
              {lang === 'en' ? '🇲🇾 Bahasa Malaysia' : '🇬🇧 English'}
            </button>
            <a
              href={`https://wa.me/${CLINIC.phone.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center bg-teal-500 text-white text-xs font-semibold py-2.5 rounded hover:bg-teal-600 transition-colors"
            >
              📅 {t({ en: 'Book Now', bm: 'Tempah Sekarang' })}
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
