'use client'

import { useLang } from '@/lib/LangContext'
import { CLINIC, REVIEWS } from '@/lib/constants'
import SectionHeader from '@/components/SectionHeader'
import RevealWrapper from '@/components/RevealWrapper'

export default function ReviewsPage() {
  const { t } = useLang()

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-deep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <div className="reveal text-center">
              <div className="inline-flex items-center gap-2 bg-white/8 text-gold-400 text-xs font-semibold tracking-[1.5px] uppercase px-4 py-2 rounded-full mb-5">
                ✦ {t({ en: 'Patient Voices', bm: 'Suara Pesakit' })}
              </div>
              <h1 className="font-display font-light text-cream-100 leading-tight mb-4"
                style={{ fontSize: 'clamp(38px, 5vw, 64px)' }}>
                {t({ en: 'What Our Patients', bm: 'Apa Yang Pesakit' })}{' '}
                <em className="italic text-teal-400">{t({ en: 'Say', bm: 'Katakan' })}</em>
              </h1>
              <p className="text-base sm:text-lg text-cream-100/55 max-w-2xl mx-auto leading-relaxed">
                {t({
                  en: 'Real experiences from the families and individuals we\'ve had the privilege of caring for over 20 years.',
                  bm: 'Pengalaman sebenar daripada keluarga dan individu yang telah kami layani selama lebih 20 tahun.',
                })}
              </p>
              {/* Rating summary */}
              <div className="mt-10 inline-flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-8 py-5">
                <div className="text-center">
                  <div className="font-display text-5xl font-semibold text-gold-400">{CLINIC.rating}</div>
                  <div className="text-gold-400 text-xl mt-1">★★★★★</div>
                </div>
                <div className="w-px h-14 bg-white/15" />
                <div className="text-left">
                  <div className="text-cream-100 font-semibold text-sm">{t({ en: 'Google Rating', bm: 'Penilaian Google' })}</div>
                  <div className="text-cream-100/50 text-xs mt-1">{t({ en: 'Based on patient reviews', bm: 'Berdasarkan ulasan pesakit' })}</div>
                </div>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 lg:py-28 bg-deep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REVIEWS.map((review, i) => (
              <RevealWrapper key={review.id} delay={i * 60}>
                <div className="reveal h-full bg-white/5 border border-white/8 rounded-2xl p-7 flex flex-col hover:bg-white/8 transition-colors">
                  {/* Stars */}
                  <div className="text-gold-400 tracking-widest text-base mb-4">
                    {'★'.repeat(review.stars)}
                  </div>
                  {/* Text */}
                  <p className="text-cream-100/75 text-sm leading-relaxed italic mb-6 flex-1">
                    {t(review.text)}
                  </p>
                  {/* Author */}
                  <div className="flex items-center gap-3 pt-5 border-t border-white/8">
                    <div className={`w-11 h-11 rounded-full ${review.color} text-white flex items-center justify-center font-bold text-sm flex-shrink-0`}>
                      {review.initial}
                    </div>
                    <div className="flex-1">
                      <div className="text-cream-100 text-sm font-semibold">{review.name}</div>
                      <div className="text-cream-100/40 text-xs mt-0.5">{t(review.date)}</div>
                    </div>
                    {/* Google icon */}
                    <div className="flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                      <span className="text-cream-100/30 text-xs">{t({ en: 'Google', bm: 'Google' })}</span>
                    </div>
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>

          {/* CTA */}
          <RevealWrapper>
            <div className="reveal text-center mt-14">
              <p className="text-cream-100/50 text-sm mb-5">
                {t({ en: 'Visited us recently? We\'d love to hear your experience!', bm: 'Baru-baru ini melawat kami? Kami ingin mendengar pengalaman anda!' })}
              </p>
              <a
                href={CLINIC.social.googleReview}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white text-sm font-semibold px-8 py-4 rounded transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                ⭐ {t({ en: 'Leave a Google Review', bm: 'Tinggalkan Ulasan Google' })}
              </a>
            </div>
          </RevealWrapper>
        </div>
      </section>
    </>
  )
}
