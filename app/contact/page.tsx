'use client'

import { useLang } from '@/lib/LangContext'
import { CLINIC } from '@/lib/constants'
import ContactCard from '@/components/ContactCard'
import RevealWrapper from '@/components/RevealWrapper'

export default function ContactPage() {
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
                {t({ en: 'Get in', bm: 'Hubungi' })}{' '}
                <em className="italic text-teal-500">{t({ en: 'Touch', bm: 'Kami' })}</em>
              </h1>
              <p className="text-base sm:text-lg text-slate max-w-xl mx-auto leading-relaxed">
                {t({
                  en: 'We\'re here to help. Reach out via WhatsApp for the fastest response, or call our office during opening hours.',
                  bm: 'Kami sedia membantu. Hubungi melalui WhatsApp untuk respons terpantas, atau hubungi pejabat kami semasa waktu buka.',
                })}
              </p>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-20 lg:py-28 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Contact Card */}
            <RevealWrapper delay={0}>
              <div className="reveal lg:col-span-1">
                <ContactCard />
              </div>
            </RevealWrapper>

            {/* Channel Cards */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  icon: '💬',
                  bg: 'bg-green-50',
                  iconColor: 'text-green-600',
                  hoverBg: 'hover:bg-green-500',
                  title: 'WhatsApp',
                  subtitle: { en: 'Fastest response', bm: 'Respons terpantas' },
                  value: CLINIC.phone.whatsappDisplay,
                  href: `https://wa.me/${CLINIC.phone.whatsapp}`,
                  cta: { en: 'Message Us', bm: 'Mesej Kami' },
                  external: true,
                },
                {
                  icon: '📞',
                  bg: 'bg-teal-50',
                  iconColor: 'text-teal-500',
                  hoverBg: 'hover:bg-teal-500',
                  title: { en: 'Office Phone', bm: 'Telefon Pejabat' },
                  subtitle: { en: 'Mon–Fri 8:30am–6pm', bm: 'Isnin–Jumaat 8:30pg–6ptg' },
                  value: CLINIC.phone.officeDisplay,
                  href: `tel:${CLINIC.phone.office}`,
                  cta: { en: 'Call Us', bm: 'Hubungi Kami' },
                  external: false,
                },
                {
                  icon: '✉️',
                  bg: 'bg-blue-50',
                  iconColor: 'text-blue-500',
                  hoverBg: 'hover:bg-blue-500',
                  title: 'Email',
                  subtitle: { en: 'We reply within 24 hours', bm: 'Kami membalas dalam 24 jam' },
                  value: CLINIC.email,
                  href: `mailto:${CLINIC.email}`,
                  cta: { en: 'Send Email', bm: 'Hantar E-mel' },
                  external: false,
                },
                {
                  icon: '📘',
                  bg: 'bg-indigo-50',
                  iconColor: 'text-indigo-500',
                  hoverBg: 'hover:bg-indigo-500',
                  title: 'Facebook',
                  subtitle: { en: 'Updates & promos', bm: 'Kemas kini & promosi' },
                  value: '@mutiaraklinik',
                  href: CLINIC.social.facebook,
                  cta: { en: 'Visit Page', bm: 'Lawati Halaman' },
                  external: true,
                },
              ].map((item, i) => (
                <RevealWrapper key={i} delay={i * 60}>
                  <div className="reveal group bg-white rounded-2xl p-6 border border-cream-200 hover:border-teal-300 hover:shadow-xl transition-all duration-300">
                    <div className={`w-12 h-12 rounded-xl ${item.bg} ${item.iconColor} flex items-center justify-center text-xl mb-4 group-hover:bg-teal-500 group-hover:text-white transition-all`}>
                      {item.icon}
                    </div>
                    <h3 className="font-semibold text-deep text-base mb-1">
                      {typeof item.title === 'object' ? t(item.title) : item.title}
                    </h3>
                    <p className="text-xs text-muted mb-3">{t(item.subtitle)}</p>
                    <p className="text-sm font-medium text-slate mb-5">{item.value}</p>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1.5 text-teal-500 text-sm font-semibold hover:text-teal-600 transition-colors"
                    >
                      {t(item.cta)} →
                    </a>
                  </div>
                </RevealWrapper>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="py-12 bg-cream-200">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <RevealWrapper>
            <div className="reveal">
              <p className="text-sm text-muted leading-relaxed">
                {t({
                  en: 'For medical emergencies, please call 999 or proceed to your nearest hospital emergency department immediately.',
                  bm: 'Untuk kecemasan perubatan, sila hubungi 999 atau pergi ke jabatan kecemasan hospital terdekat dengan segera.',
                })}
              </p>
            </div>
          </RevealWrapper>
        </div>
      </section>
    </>
  )
}
