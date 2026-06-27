'use client'
import { useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleCheckout() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/create-checkout-session', { method: 'POST' })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        setError('Błąd płatności. Spróbuj ponownie.')
      }
    } catch {
      setError('Błąd połączenia. Spróbuj ponownie.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={styles.main}>

      {/* NAV */}
      <nav className={styles.nav}>
        <span className={styles.logo}>SoCap</span>
        <button className={styles.navCta} onClick={handleCheckout} disabled={loading}>
          {loading ? 'Przekierowanie…' : 'Zarezerwuj call — 1 zł'}
        </button>
      </nav>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.eyebrow}>Dla firm 50–300 pracowników</div>
        <h1 className={styles.headline}>
          Twoja firma płaci<br />
          za dużo ZUS.
        </h1>
        <p className={styles.subheadline}>
          System tokenów SoCap pozwala legalnie obniżyć koszty składek o 30–50%.<br />
          Dowiedz się w 60 minut, czy to działa w Twojej firmie.
        </p>
        <div className={styles.heroActions}>
          <button className={styles.primaryBtn} onClick={handleCheckout} disabled={loading}>
            {loading ? 'Przekierowanie…' : 'Zarezerwuj konsultację — 1 zł'}
          </button>
          <span className={styles.heroNote}>Bez zobowiązań. Pierwsza rozmowa za symboliczną złotówkę.</span>
        </div>
        {error && <p className={styles.error}>{error}</p>}
      </section>

      {/* SOCIAL PROOF BAR */}
      <div className={styles.proofBar}>
        <div className={styles.proofItem}>
          <strong>127</strong>
          <span>firm już wdrożyło SoCap</span>
        </div>
        <div className={styles.proofDivider} />
        <div className={styles.proofItem}>
          <strong>34%</strong>
          <span>średnia redukcja kosztów ZUS</span>
        </div>
        <div className={styles.proofDivider} />
        <div className={styles.proofItem}>
          <strong>60 min</strong>
          <span>wystarczy na pełną analizę</span>
        </div>
      </div>

      {/* PROBLEM */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.problemGrid}>
            <div className={styles.problemText}>
              <p className={styles.sectionLabel}>Problem</p>
              <h2 className={styles.sectionTitle}>
                ZUS pochłania budżet,<br />który mógłby pracować.
              </h2>
              <p className={styles.sectionBody}>
                Przy 100 pracownikach zarabiających średnio 8 000 zł, firma płaci ponad
                200 000 zł miesięcznie tylko w składkach. Większość prezesów nie wie,
                że część tej kwoty można legalnie przekierować na wynagrodzenie tokenowe.
              </p>
              <p className={styles.sectionBody}>
                SoCap to nie obejście prawa — to optymalizacja zatwierdzona przez doradców
                podatkowych i prawników.
              </p>
            </div>
            <div className={styles.problemVisual}>
              <div className={styles.calcCard}>
                <p className={styles.calcLabel}>Przykład: 100 pracowników</p>
                <div className={styles.calcRow}>
                  <span>Obecny koszt ZUS / mies.</span>
                  <strong className={styles.calcBad}>204 000 zł</strong>
                </div>
                <div className={styles.calcRow}>
                  <span>Po wdrożeniu SoCap</span>
                  <strong className={styles.calcGood}>~135 000 zł</strong>
                </div>
                <div className={styles.calcSaving}>
                  Oszczędność: <strong>~69 000 zł / mies.</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className={styles.sectionGray}>
        <div className={styles.container}>
          <p className={styles.sectionLabel}>Jak to działa</p>
          <h2 className={styles.sectionTitle}>Trzy kroki od decyzji do oszczędności</h2>
          <div className={styles.stepsGrid}>
            <div className={styles.stepCard}>
              <div className={styles.stepNum}>1</div>
              <h3>Call diagnostyczny</h3>
              <p>60 minut z ekspertem SoCap. Analizujemy strukturę zatrudnienia i szacujemy potencjał oszczędności dla Twojej firmy.</p>
            </div>
            <div className={styles.stepCard}>
              <div className={styles.stepNum}>2</div>
              <h3>Propozycja wdrożenia</h3>
              <p>Otrzymujesz spersonalizowany raport z planem wdrożenia, analizą prawną i estymowanymi oszczędnościami.</p>
            </div>
            <div className={styles.stepCard}>
              <div className={styles.stepNum}>3</div>
              <h3>Wdrożenie i oszczędności</h3>
              <p>Nasz zespół przeprowadza Cię przez cały proces. Pierwsze efekty widoczne już po 30 dniach.</p>
            </div>
          </div>
        </div>
      </section>

      {/* OBJECTION HANDLING */}
      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.sectionLabel}>Najczęstsze pytania</p>
          <h2 className={styles.sectionTitle}>Zanim powiesz „to nie dla nas"</h2>
          <div className={styles.faqGrid}>
            {[
              {
                q: 'Czy to legalne?',
                a: 'Tak. System SoCap działa w oparciu o obowiązujące przepisy prawa pracy i podatkowego. Każde wdrożenie przechodzi weryfikację prawną.'
              },
              {
                q: 'Dla jak dużej firmy to ma sens?',
                a: 'Optymalizacja jest opłacalna od 20 pracowników. Największy efekt skali widać przy 50–300 osobach.'
              },
              {
                q: 'Ile trwa wdrożenie?',
                a: 'Od podpisania umowy do pierwszych oszczędności mijają typowo 3–6 tygodni.'
              },
              {
                q: 'Co jeśli call nie wniesie wartości?',
                a: 'Zwracamy 1 zł bez pytania. Zależy nam na długoterminowej współpracy, nie na symbolicznych opłatach.'
              },
            ].map((item, i) => (
              <div key={i} className={styles.faqItem}>
                <h4>{item.q}</h4>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <h2 className={styles.ctaTitle}>
            60 minut. 1 złoty.<br />Pełna analiza Twojej firmy.
          </h2>
          <p className={styles.ctaBody}>
            Zarezerwuj call i dowiedz się, ile możesz zaoszczędzić jeszcze w tym kwartale.
          </p>
          <button className={styles.primaryBtnLarge} onClick={handleCheckout} disabled={loading}>
            {loading ? 'Przekierowanie…' : 'Zarezerwuj teraz — 1 zł'}
          </button>
          {error && <p className={styles.error}>{error}</p>}
          <p className={styles.ctaFootnote}>
            Płatność bezpieczna · Stripe · Potwierdzenie na e-mail
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <p>© 2026 SoCap · <span className={styles.footerLink}>Polityka prywatności</span> · <span className={styles.footerLink}>Regulamin</span></p>
        </div>
      </footer>

    </main>
  )
}
