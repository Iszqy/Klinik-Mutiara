'use client'

import { useLang } from '@/lib/LangContext'
import { CLINIC } from '@/lib/constants'
import RevealWrapper from '@/components/RevealWrapper'

export default function LocationPage() {
  const { t } = useLang()

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-teal-50 to-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="reveal text-center">
              <h1 className="font-display font-light text-deep leading-tight mb-4"
                style={{ fontSize: 'clamp(38px, 5vw, 64px)' }}>
                {t({ en: 'Find', bm: 'Cari' })}{' '}
                <em className="italic text-teal-500">{t({ en: 'Us', bm: 'Kami' })}</em>
              </h1>
              <p className="text-base sm:text-lg text-slate max-w-xl mx-auto leading-relaxed">
                {t({
                  en: 'Conveniently located in Prima Sri Gombak, easily accessible from Wangsa Maju, Gombak and Batu Caves.',
                  bm: 'Terletak dengan selesa di Prima Sri Gombak, mudah diakses dari Wangsa Maju, Gombak dan Batu Caves.',
                })}
              </p>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Map + Info */}
      <section className="py-16 lg:py-24 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Info */}
            <RevealWrapper>
              <div className="reveal space-y-6">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[2px] uppercase text-gold-500">
                  <span className="w-7 h-px bg-gold-500" />
                  {t({ en: 'Our Location', bm: 'Lokasi Kami' })}
                </div>

                {/* Address */}
                <div className="bg-white rounded-2xl p-6 border-l-4 border-teal-500 shadow-sm">
                  <div className="text-xs text-muted uppercase tracking-widest mb-2">
                    {t({ en: 'Address', bm: 'Alamat' })}
                  </div>
                  <p className="text-deep font-medium leading-relaxed">
                    {CLINIC.address.line1}<br />
                    {CLINIC.address.line2}<br />
                    {CLINIC.address.city}, {CLINIC.address.postcode}<br />
                    {CLINIC.address.country}
                  </p>
                </div>

                {/* Map buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={CLINIC.maps.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm py-3.5 px-5 rounded transition-all hover:-translate-y-0.5"
                  >
                    🗺️ {t({ en: 'Open in Google Maps', bm: 'Buka di Google Maps' })}
                  </a>
                  <a
                    href={CLINIC.maps.waze}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-slate hover:bg-deep text-white font-semibold text-sm py-3.5 px-5 rounded transition-all hover:-translate-y-0.5"
                  >
                    🚗 {t({ en: 'Open in Waze', bm: 'Buka di Waze' })}
                  </a>
                </div>

                {/* Hours */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="text-xs text-muted uppercase tracking-widest mb-4">
                    {t({ en: 'Operating Hours', bm: 'Waktu Operasi' })}
                  </div>
                  <div className="space-y-3">
                    {CLINIC.hours.map((h, i) => (
                      <div key={i} className="flex justify-between items-center text-sm">
                        <span className="text-muted">{t(h.day)}</span>
                        <span className={`font-semibold ${typeof h.time === 'object' ? 'text-red-500' : 'text-deep'}`}>
                          {typeof h.time === 'object' ? t(h.time) : h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-cream-200 text-xs text-muted">
                    {t({ en: '* Hours may vary on public holidays. Call ahead to confirm.', bm: '* Waktu mungkin berbeza pada cuti umum. Sila hubungi terlebih dahulu untuk pengesahan.' })}
                  </div>
                </div>

                {/* Getting here */}
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="text-xs text-muted uppercase tracking-widest mb-4">
                    {t({ en: 'Getting Here', bm: 'Cara Ke Sini' })}
                  </div>
                  <div className="space-y-3 text-sm text-slate">
                    <div className="flex items-start gap-3">
                      <span>🚗</span>
                      <span>{t({ en: 'By Car: Accessible from MRR2, DUKE and Jalan Gombak. Ample parking available.', bm: 'Dengan Kereta: Boleh diakses dari MRR2, DUKE dan Jalan Gombak. Tempat letak kereta yang mencukupi.' })}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span>🚌</span>
                      <span>{t({ en: 'By Bus: Several RapidKL bus routes serve the Wangsa Maju / Sri Gombak area.', bm: 'Dengan Bas: Beberapa laluan bas RapidKL beroperasi di kawasan Wangsa Maju / Sri Gombak.' })}</span>
                    </div>
                  </div>
                </div>
              </div>
            </RevealWrapper>

            {/* Map Embed */}
            <RevealWrapper delay={150}>
              <div className="reveal rounded-3xl overflow-hidden shadow-2xl border border-gold-300/20" style={{ height: '550px' }}>
                <iframe
                  src={CLINIC.maps.embed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Klinik Mutiara Location"
                />
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>
    </>
  )
}
