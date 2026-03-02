'use client'

import { useLang } from '@/lib/LangContext'
import { CLINIC } from '@/lib/constants'

export default function ContactCard({ className = '' }: { className?: string }) {
  const { t } = useLang()

  return (
    <div
      className={`bg-white rounded-2xl p-8 shadow-xl border border-gold-300/20 ${className}`}
    >
      <h3 className="font-display text-xl font-semibold text-deep mb-6 pb-4 border-b border-gold-300/30">
        {t({ en: 'Contact Us', bm: 'Hubungi Kami' })}
      </h3>

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${CLINIC.phone.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-start gap-4 mb-5 group"
      >
        <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-500 flex items-center justify-center text-lg flex-shrink-0 group-hover:bg-teal-500 group-hover:text-white transition-colors">
          💬
        </div>
        <div>
          <div className="text-[10px] text-muted uppercase tracking-widest mb-0.5">
            WhatsApp / {t({ en: 'Mobile', bm: 'Telefon Bimbit' })}
          </div>
          <div className="text-sm font-semibold text-teal-500 group-hover:text-teal-600 transition-colors">
            {CLINIC.phone.whatsappDisplay}
          </div>
        </div>
      </a>

      {/* Office */}
      <a
        href={`tel:${CLINIC.phone.office}`}
        className="flex items-start gap-4 mb-5 group"
      >
        <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-500 flex items-center justify-center text-lg flex-shrink-0 group-hover:bg-teal-500 group-hover:text-white transition-colors">
          📞
        </div>
        <div>
          <div className="text-[10px] text-muted uppercase tracking-widest mb-0.5">
            {t({ en: 'Office Line', bm: 'Talian Pejabat' })}
          </div>
          <div className="text-sm font-semibold text-deep group-hover:text-teal-500 transition-colors">
            {CLINIC.phone.officeDisplay}
          </div>
        </div>
      </a>

      {/* Email */}
      <a
        href={`mailto:${CLINIC.email}`}
        className="flex items-start gap-4 mb-5 group"
      >
        <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-500 flex items-center justify-center text-lg flex-shrink-0 group-hover:bg-teal-500 group-hover:text-white transition-colors">
          ✉️
        </div>
        <div>
          <div className="text-[10px] text-muted uppercase tracking-widest mb-0.5">Email</div>
          <div className="text-sm font-semibold text-deep group-hover:text-teal-500 transition-colors">
            {CLINIC.email}
          </div>
        </div>
      </a>

      {/* Address */}
      <div className="flex items-start gap-4 mb-6">
        <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-500 flex items-center justify-center text-lg flex-shrink-0">
          📍
        </div>
        <div>
          <div className="text-[10px] text-muted uppercase tracking-widest mb-0.5">
            {t({ en: 'Address', bm: 'Alamat' })}
          </div>
          <div className="text-sm text-deep leading-relaxed">
            {CLINIC.address.line1},<br />
            {CLINIC.address.line2},<br />
            {CLINIC.address.city}, {CLINIC.address.postcode}
          </div>
        </div>
      </div>

      {/* Hours */}
      <div className="pt-5 border-t border-gold-300/30">
        <div className="text-[10px] text-muted uppercase tracking-widest mb-3">
          {t({ en: 'Opening Hours', bm: 'Waktu Buka' })}
        </div>
        {CLINIC.hours.map((h, i) => (
          <div key={i} className="flex justify-between text-sm mb-2">
            <span className="text-muted">{typeof h.day === 'object' ? t(h.day) : h.day}</span>
            <span className="font-medium text-deep">
              {typeof h.time === 'object' ? t(h.time) : h.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
