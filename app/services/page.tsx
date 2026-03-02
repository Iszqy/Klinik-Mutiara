'use client'

import Link from 'next/link'
import { useLang } from '@/lib/LangContext'
import { CLINIC, SERVICES } from '@/lib/constants'
import SectionHeader from '@/components/SectionHeader'
import RevealWrapper from '@/components/RevealWrapper'

export default function ServicesPage() {
  const { t } = useLang()

  return (
    <>
      {/* Page Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-teal-50 to-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="reveal text-center">
              <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-600 text-xs font-semibold tracking-[1.5px] uppercase px-4 py-2 rounded-full mb-5">
                ✦ {CLINIC.name}
              </div>
              <h1 className="font-display font-light text-deep leading-tight mb-4"
                style={{ fontSize: 'clamp(38px, 5vw, 64px)' }}>
                {t({ en: 'Our', bm: 'Perkhidmatan' })}{' '}
                <em className="italic text-teal-500">{t({ en: 'Services', bm: 'Kami' })}</em>
              </h1>
              <p className="text-base sm:text-lg text-slate max-w-2xl mx-auto leading-relaxed">
                {t({
                  en: 'From everyday illnesses to specialised treatments — we provide comprehensive, compassionate care for every member of your family.',
                  bm: 'Dari penyakit harian hingga rawatan khusus — kami menyediakan penjagaan komprehensif dan penuh kasih sayang untuk setiap ahli keluarga anda.',
                })}
              </p>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-28 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => (
              <RevealWrapper key={service.id} delay={i * 50}>
                <div className="reveal group bg-white rounded-2xl p-8 border border-transparent hover:border-teal-400/50 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300">
                  <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-500 flex items-center justify-center text-3xl mb-6 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300 group-hover:scale-110">
                    {service.icon}
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-deep mb-3">
                    {t(service.name)}
                  </h2>
                  <p className="text-sm text-muted leading-relaxed">{t(service.desc)}</p>
                  <div className="mt-6 pt-5 border-t border-cream-200">
                    <a
                      href={`https://wa.me/${CLINIC.phone.whatsapp}?text=Hi, I'd like to enquire about ${service.name.en} service.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-teal-500 text-sm font-semibold hover:text-teal-600 transition-colors"
                    >
                      {t({ en: 'Enquire Now', bm: 'Tanya Sekarang' })} →
                    </a>
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-cream-200">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <RevealWrapper>
            <div className="reveal">
              <h2 className="font-display font-light text-deep text-3xl sm:text-4xl mb-4">
                {t({ en: 'Not sure which service you need?', bm: 'Tidak pasti perkhidmatan yang diperlukan?' })}
              </h2>
              <p className="text-muted mb-8">
                {t({
                  en: 'WhatsApp or call us and our friendly team will guide you to the right care.',
                  bm: 'WhatsApp atau hubungi kami dan pasukan kami akan membimbing anda ke penjagaan yang tepat.',
                })}
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href={`https://wa.me/${CLINIC.phone.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm px-7 py-3.5 rounded transition-all"
                >
                  💬 {t({ en: 'WhatsApp Us', bm: 'WhatsApp Kami' })}
                </a>
                <a
                  href={`tel:${CLINIC.phone.office}`}
                  className="inline-flex items-center gap-2 border-[1.5px] border-teal-500 text-teal-600 hover:bg-teal-50 font-semibold text-sm px-7 py-3.5 rounded transition-all"
                >
                  📞 {CLINIC.phone.officeDisplay}
                </a>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>
    </>
  )
}
