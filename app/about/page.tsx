'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLang } from '@/lib/LangContext'
import { CLINIC } from '@/lib/constants'
import SectionHeader from '@/components/SectionHeader'
import RevealWrapper from '@/components/RevealWrapper'

export default function AboutPage() {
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
                {t({ en: 'About', bm: 'Tentang' })}{' '}
                <em className="italic text-teal-500">{t({ en: 'Us', bm: 'Kami' })}</em>
              </h1>
              <p className="text-base sm:text-lg text-slate max-w-2xl mx-auto leading-relaxed">
                {t({
                  en: 'Two decades of compassionate, community-focused healthcare in Prima Sri Gombak.',
                  bm: 'Dua dekad penjagaan kesihatan yang penuh kasih sayang dan berfokus komuniti di Prima Sri Gombak.',
                })}
              </p>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-28 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <RevealWrapper>
              <div className="reveal relative">
                <div className="bg-white rounded-3xl p-12 flex items-center justify-center shadow-xl border border-gold-300/20 max-w-sm">
                  <Image
                    src="/logo.png"
                    alt="Klinik Mutiara Logo"
                    width={280}
                    height={280}
                    className="object-contain"
                  />
                </div>
                <div className="absolute -bottom-6 -right-4 bg-teal-500 text-white rounded-2xl p-5 shadow-xl">
                  <span className="font-display text-4xl font-semibold block">20+</span>
                  <span className="text-sm text-white/80 mt-1 block">
                    {t({ en: 'Years of Care', bm: 'Tahun Penjagaan' })}
                  </span>
                </div>
              </div>
            </RevealWrapper>

            <RevealWrapper delay={150}>
              <div className="reveal">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[2px] uppercase mb-4 text-gold-500">
                  <span className="w-7 h-px bg-gold-500" />
                  {t({ en: 'Our Story', bm: 'Kisah Kami' })}
                </div>
                <h2 className="font-display font-light text-deep leading-tight mb-6"
                  style={{ fontSize: 'clamp(30px, 3.5vw, 46px)' }}>
                  {t({ en: 'Trusted Care Since', bm: 'Penjagaan Dipercayai Sejak' })}{' '}
                  <em className="italic text-teal-500">2005</em>
                </h2>
                <p className="text-slate leading-relaxed mb-4">
                  {t({
                    en: 'Klinik Mutiara was founded in 2005 with a simple but powerful mission: to provide accessible, high-quality medical care to every family in Prima Sri Gombak, regardless of background.',
                    bm: 'Klinik Mutiara diasaskan pada 2005 dengan misi yang sederhana tetapi berkuasa: menyediakan penjagaan perubatan berkualiti tinggi yang boleh diakses oleh setiap keluarga di Prima Sri Gombak.',
                  })}
                </p>
                <p className="text-slate leading-relaxed mb-4">
                  {t({
                    en: 'Over two decades, we have grown from a small neighbourhood GP clinic to a full-service health centre offering 9 specialised services. Yet our heart remains the same — knowing our patients by name, understanding their histories, and treating each person with dignity and respect.',
                    bm: 'Selama dua dekad, kami telah berkembang dari klinik GP kejiranan kecil kepada pusat kesihatan perkhidmatan penuh yang menawarkan 9 perkhidmatan khusus. Namun hati kami tetap sama — mengenali pesakit kami dengan nama, memahami sejarah mereka, dan merawat setiap orang dengan maruah dan hormat.',
                  })}
                </p>
                <p className="text-slate leading-relaxed">
                  {t({
                    en: 'Our experienced doctors and nurses work collaboratively to ensure you receive not just treatment, but genuine care — the kind that makes you feel heard and valued.',
                    bm: 'Doktor dan jururawat berpengalaman kami bekerjasama untuk memastikan anda menerima bukan sahaja rawatan, tetapi penjagaan yang tulus — jenis yang membuatkan anda berasa didengar dan dihargai.',
                  })}
                </p>
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealWrapper>
            <SectionHeader
              tag={t({ en: 'Our Values', bm: 'Nilai Kami' })}
              title={t({ en: 'What We', bm: 'Apa Yang' })}
              titleHighlight={t({ en: 'Stand For', bm: 'Kami Pegang' })}
              center
            />
          </RevealWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: '💙',
                title: { en: 'Compassion', bm: 'Belas Kasihan' },
                desc: {
                  en: 'We treat every patient as we would our own family — with warmth, patience and genuine care.',
                  bm: 'Kami merawat setiap pesakit seperti keluarga sendiri — dengan kehangatan, kesabaran dan penjagaan yang tulus.',
                },
              },
              {
                icon: '🏆',
                title: { en: 'Excellence', bm: 'Kecemerlangan' },
                desc: {
                  en: 'Our doctors stay updated with the latest medical knowledge to provide the best possible care.',
                  bm: 'Doktor kami sentiasa mengikuti perkembangan ilmu perubatan terkini untuk memberikan penjagaan terbaik.',
                },
              },
              {
                icon: '🤝',
                title: { en: 'Accessibility', bm: 'Kebolehaksesan' },
                desc: {
                  en: 'Quality healthcare should be available to everyone. We are committed to accessible, affordable care.',
                  bm: 'Penjagaan kesihatan berkualiti harus tersedia untuk semua orang. Kami komited untuk penjagaan yang mudah diakses dan berpatutan.',
                },
              },
            ].map((val, i) => (
              <RevealWrapper key={i} delay={i * 80}>
                <div className="reveal text-center p-8 bg-white rounded-2xl border border-gold-300/20">
                  <div className="text-4xl mb-4">{val.icon}</div>
                  <h3 className="font-display text-xl font-semibold text-deep mb-3">{t(val.title)}</h3>
                  <p className="text-sm text-muted leading-relaxed">{t(val.desc)}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-teal-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { num: '2005', label: { en: 'Year Founded', bm: 'Tahun Ditubuhkan' } },
              { num: '20+', label: { en: 'Years of Service', bm: 'Tahun Perkhidmatan' } },
              { num: '9', label: { en: 'Specialised Services', bm: 'Perkhidmatan Khusus' } },
              { num: '★ 4.8', label: { en: 'Google Rating', bm: 'Penilaian Google' } },
            ].map((stat, i) => (
              <RevealWrapper key={i} delay={i * 60}>
                <div className="reveal">
                  <div className="font-display text-4xl sm:text-5xl font-semibold text-white mb-2">
                    {stat.num}
                  </div>
                  <div className="text-white/70 text-sm tracking-wide">{t(stat.label)}</div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
