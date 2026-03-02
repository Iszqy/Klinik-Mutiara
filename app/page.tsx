'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLang } from '@/lib/LangContext'
import { CLINIC, SERVICES, REVIEWS } from '@/lib/constants'
import SectionHeader from '@/components/SectionHeader'
import ContactCard from '@/components/ContactCard'
import RevealWrapper from '@/components/RevealWrapper'

export default function HomePage() {
  const { t } = useLang()

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden bg-gradient-to-br from-teal-50 via-cream-100 to-cream-200">
        {/* Decorative orbs */}
        <div className="absolute -right-32 -top-20 w-[600px] h-[600px] rounded-full bg-radial-gradient opacity-40 pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(42,122,114,0.10) 0%, transparent 70%)' }} />
        <div className="absolute -left-20 bottom-0 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(201,169,110,0.08) 0%, transparent 70%)' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text */}
            <RevealWrapper>
              <div className="reveal">
                <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-600 text-xs font-semibold tracking-[1.5px] uppercase px-4 py-2 rounded-full mb-6">
                  <span>✦</span> {CLINIC.name} · Est. {CLINIC.established}
                </div>
                <h1 className="font-display font-light text-deep leading-[1.08] mb-6"
                  style={{ fontSize: 'clamp(42px, 5.5vw, 76px)' }}>
                  {t({ en: 'Your Family\'s', bm: 'Kesihatan' })}{' '}
                  <em className="italic text-teal-500">
                    {t({ en: 'Health,', bm: 'Keluarga' })}
                  </em>
                  <br />
                  {t({ en: 'Our Priority', bm: 'Anda, Keutamaan Kami' })}
                </h1>
                <p className="text-base sm:text-lg text-slate leading-relaxed max-w-lg mb-10">
                  {t({
                    en: 'Comprehensive GP and specialist care for every stage of life. Proudly serving the Prima Sri Gombak community with compassion since 2005.',
                    bm: 'Penjagaan GP dan pakar yang komprehensif untuk setiap peringkat kehidupan. Melayani komuniti Prima Sri Gombak dengan penuh kasih sayang sejak 2005.',
                  })}
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/${CLINIC.phone.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm px-7 py-3.5 rounded transition-all hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    📅 {t({ en: 'Book via WhatsApp', bm: 'Tempah via WhatsApp' })}
                  </a>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 border-[1.5px] border-teal-500 text-teal-600 hover:bg-teal-500 hover:text-white font-semibold text-sm px-7 py-3.5 rounded transition-all"
                  >
                    {t({ en: 'View Services', bm: 'Lihat Perkhidmatan' })}
                  </Link>
                </div>

                {/* Stats bar */}
                <div className="mt-12 flex gap-8 pt-8 border-t border-gold-300/40">
                  {[
                    { num: '20+', label: { en: 'Years of Care', bm: 'Tahun Penjagaan' } },
                    { num: '9', label: { en: 'Services', bm: 'Perkhidmatan' } },
                    { num: '★ 4.8', label: { en: 'Google Rating', bm: 'Penilaian Google' } },
                  ].map((stat, i) => (
                    <div key={i}>
                      <div className="font-display text-2xl sm:text-3xl font-semibold text-teal-500">
                        {stat.num}
                      </div>
                      <div className="text-xs text-muted mt-1 tracking-wide">{t(stat.label)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealWrapper>

            {/* Contact Card */}
            <RevealWrapper delay={150}>
              <div className="reveal reveal-delay-2">
                <ContactCard />
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="py-20 lg:py-28 bg-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <SectionHeader
              tag={t({ en: 'What We Offer', bm: 'Apa Yang Kami Tawarkan' })}
              title={t({ en: 'Our', bm: 'Perkhidmatan' })}
              titleHighlight={t({ en: 'Services', bm: 'Kami' })}
              subtitle={t({
                en: 'From routine check-ups to specialised treatments — everything your family needs under one roof.',
                bm: 'Dari pemeriksaan rutin hingga rawatan khusus — semua keperluan kesihatan keluarga anda di bawah satu bumbung.',
              })}
              center
            />
          </RevealWrapper>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.slice(0, 6).map((service, i) => (
              <RevealWrapper key={service.id} delay={i * 60}>
                <div className="reveal group bg-white rounded-2xl p-7 border border-transparent hover:border-teal-400/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default">
                  <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-500 flex items-center justify-center text-2xl mb-5 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-deep mb-2.5">
                    {t(service.name)}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{t(service.desc)}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>

          <RevealWrapper>
            <div className="reveal text-center mt-12">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 border-[1.5px] border-teal-500 text-teal-600 hover:bg-teal-500 hover:text-white font-semibold text-sm px-8 py-3.5 rounded transition-all"
              >
                {t({ en: 'View All 9 Services →', bm: 'Lihat Semua 9 Perkhidmatan →' })}
              </Link>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* ── REVIEWS PREVIEW ── */}
      <section className="py-20 lg:py-28 bg-deep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <SectionHeader
              tag={t({ en: 'Patient Reviews', bm: 'Ulasan Pesakit' })}
              title={t({ en: 'What Our Patients', bm: 'Apa Yang Pesakit' })}
              titleHighlight={t({ en: 'Say', bm: 'Katakan' })}
              subtitle={t({
                en: 'Real experiences from the community we\'ve had the privilege of caring for.',
                bm: 'Pengalaman sebenar daripada komuniti yang telah kami layani.',
              })}
              light
            />
          </RevealWrapper>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {REVIEWS.slice(0, 3).map((review, i) => (
              <RevealWrapper key={review.id} delay={i * 80}>
                <div className="reveal bg-white/5 border border-white/8 rounded-2xl p-7 hover:bg-white/8 transition-colors">
                  <div className="text-gold-400 tracking-widest text-base mb-4">
                    {'★'.repeat(review.stars)}
                  </div>
                  <p className="text-cream-100/75 text-sm leading-relaxed italic mb-6">
                    {t(review.text)}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${review.color} text-white flex items-center justify-center text-sm font-bold flex-shrink-0`}>
                      {review.initial}
                    </div>
                    <div>
                      <div className="text-cream-100 text-sm font-semibold">{review.name}</div>
                      <div className="text-cream-100/40 text-xs mt-0.5">{t(review.date)}</div>
                    </div>
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>

          <RevealWrapper>
            <div className="reveal text-center mt-10 flex flex-wrap gap-3 justify-center">
              <Link
                href="/reviews"
                className="inline-flex items-center gap-2 border border-white/20 text-cream-100/70 hover:border-gold-400 hover:text-gold-400 text-sm font-semibold px-6 py-3 rounded transition-all"
              >
                {t({ en: 'Read All Reviews', bm: 'Baca Semua Ulasan' })}
              </Link>
              <a
                href={CLINIC.social.googleReview}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white text-sm font-semibold px-6 py-3 rounded transition-all"
              >
                ⭐ {t({ en: 'Leave a Review', bm: 'Tinggalkan Ulasan' })}
              </a>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* ── CONTACT CTA ── */}
      <section className="py-16 lg:py-20 bg-teal-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <RevealWrapper>
              <div className="reveal text-center lg:text-left">
                <h2 className="font-display font-light text-white leading-tight"
                  style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
                  {t({ en: 'Ready to', bm: 'Bersedia' })}{' '}
                  <em className="italic">{t({ en: 'Book', bm: 'Membuat' })}</em>{' '}
                  {t({ en: 'an Appointment?', bm: 'Temujanji?' })}
                </h2>
                <p className="text-white/70 text-base mt-2">
                  {t({
                    en: 'WhatsApp us for the fastest response. We\'ll confirm your slot right away.',
                    bm: 'WhatsApp kami untuk respons terpantas. Kami akan mengesahkan slot anda dengan segera.',
                  })}
                </p>
              </div>
            </RevealWrapper>
            <RevealWrapper delay={150}>
              <div className="reveal reveal-delay-2 flex flex-wrap gap-3 justify-center">
                <a
                  href={`https://wa.me/${CLINIC.phone.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-white text-teal-600 font-semibold text-sm px-6 py-3.5 rounded hover:bg-cream-100 transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span className="text-lg">💬</span>
                  <span>{CLINIC.phone.whatsappDisplay}</span>
                </a>
                <a
                  href={`tel:${CLINIC.phone.office}`}
                  className="flex items-center gap-3 border-2 border-white/40 text-white font-semibold text-sm px-6 py-3.5 rounded hover:bg-white/10 transition-all"
                >
                  <span className="text-lg">📞</span>
                  <span>{CLINIC.phone.officeDisplay}</span>
                </a>
                <a
                  href={CLINIC.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 border-2 border-white/40 text-white font-semibold text-sm px-6 py-3.5 rounded hover:bg-white/10 transition-all"
                >
                  <span className="text-lg">📘</span>
                  <span>Facebook</span>
                </a>
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>
    </>
  )
}
