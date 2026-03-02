'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLang } from '@/lib/LangContext'
import { CLINIC } from '@/lib/constants'

export default function Footer() {
  const { t } = useLang()

  return (
    <footer className="bg-deep text-cream-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                <Image src="/logo.png" alt="Klinik Mutiara" fill className="object-contain brightness-[2]" />
              </div>
              <span className="font-display text-lg font-semibold text-cream-100">
                {CLINIC.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-5">
              {t({
                en: 'Compassionate GP care for the whole family since 2005.',
                bm: 'Penjagaan GP yang penuh kasih sayang untuk seluruh keluarga sejak 2005.',
              })}
            </p>
            <div className="flex gap-3">
              <a
                href={CLINIC.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/8 hover:bg-teal-500 flex items-center justify-center text-sm transition-colors duration-200"
                aria-label="Facebook"
              >
                f
              </a>
              <a
                href={`https://wa.me/${CLINIC.phone.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/8 hover:bg-teal-500 flex items-center justify-center text-sm transition-colors duration-200"
                aria-label="WhatsApp"
              >
                💬
              </a>
              <a
                href={CLINIC.social.googleReview}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/8 hover:bg-gold-500 flex items-center justify-center text-sm transition-colors duration-200"
                aria-label="Google Review"
              >
                ⭐
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-base font-semibold text-cream-100 mb-4 tracking-wide">
              {t({ en: 'Quick Links', bm: 'Pautan Pantas' })}
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: '/services', label: { en: 'Our Services', bm: 'Perkhidmatan Kami' } },
                { href: '/about', label: { en: 'About Us', bm: 'Tentang Kami' } },
                { href: '/reviews', label: { en: 'Patient Reviews', bm: 'Ulasan Pesakit' } },
                { href: '/location', label: { en: 'Find Us', bm: 'Cari Kami' } },
                { href: '/contact', label: { en: 'Contact', bm: 'Hubungi' } },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-gold-400 transition-colors duration-200"
                  >
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-base font-semibold text-cream-100 mb-4 tracking-wide">
              {t({ en: 'Services', bm: 'Perkhidmatan' })}
            </h3>
            <ul className="space-y-2.5">
              {[
                { en: 'GP Clinic', bm: 'Klinik GP' },
                { en: 'Occupational Health', bm: 'Kesihatan Pekerjaan' },
                { en: 'Wound Care', bm: 'Rawatan Luka' },
                { en: 'Vaccination', bm: 'Vaksinasi' },
                { en: 'Full Blood Test', bm: 'Ujian Darah' },
                { en: 'Aesthetic', bm: 'Estetik' },
              ].map((s, i) => (
                <li key={i} className="text-sm">
                  {t(s)}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-base font-semibold text-cream-100 mb-4 tracking-wide">
              {t({ en: 'Contact', bm: 'Hubungi' })}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`https://wa.me/${CLINIC.phone.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 hover:text-gold-400 transition-colors"
                >
                  <span className="mt-0.5">📱</span>
                  <span>{CLINIC.phone.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CLINIC.phone.office}`}
                  className="flex items-start gap-2 hover:text-gold-400 transition-colors"
                >
                  <span className="mt-0.5">📞</span>
                  <span>{CLINIC.phone.officeDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC.email}`}
                  className="flex items-start gap-2 hover:text-gold-400 transition-colors"
                >
                  <span className="mt-0.5">✉️</span>
                  <span>{CLINIC.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5">📍</span>
                <span className="leading-relaxed">{CLINIC.address.full}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-100/30">
          <p>© {new Date().getFullYear()} {CLINIC.name}. {t({ en: 'All rights reserved.', bm: 'Hak cipta terpelihara.' })}</p>
          <p>{t({ en: 'Serving Prima Sri Gombak since 2005', bm: 'Melayani Prima Sri Gombak sejak 2005' })}</p>
        </div>
      </div>
    </footer>
  )
}
