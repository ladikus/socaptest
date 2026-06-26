# SoCap Onboarding Call — Landing Page

**Stack:** Next.js 14 (App Router) · Stripe Checkout · Vercel

---

## Narzędzia AI użyte w projekcie

| Narzędzie | Zastosowanie |
|---|---|
| **Claude (Anthropic)** | Architektura projektu, cały kod (Next.js, CSS, API route), copy lendingu, struktura lejka |
| **Claude** | README, analiza persony CFO/CEO, dobór argumentów sprzedażowych |

Projekt powstał w modelu **human-in-the-loop**: ja jako marketer definiowałem cel biznesowy, personę i logikę lejka — Claude generował kod i copy, ja weryfikowałem i kierowałem iteracjami.

---

## 2–3 prompty, które najbardziej zaważyły na wyniku

### Prompt 1 — Architektura lejka
> *„Zbuduj Next.js landing page dla produktu SoCap Onboarding Call (60-min konsultacja za 1 zł). Persona: prezes/CFO firmy 50–300 osób zaciekawiony obniżeniem kosztów ZUS. Styl: Apple-vibe, minimal, dużo białej przestrzeni. Struktura: hero z jednym mocnym zdaniem → social proof → problem + kalkulator → how it works → FAQ → CTA. Stripe Checkout w trybie testowym."*

**Efekt:** Claude wygenerował kompletną strukturę komponentów, logikę API route i CSS module w jednej iteracji.

### Prompt 2 — Copy hero sekcji
> *„Napisz nagłówek hero dla prezesa polskiej firmy 50–300 os. Nie może brzmieć jak reklama. Powinien uderzyć w ból: nadmierne koszty ZUS. Jedno zdanie, maksymalnie 6 słów, styl jak Apple."*

**Efekt:** „Twoja firma płaci za dużo ZUS." — prosty, konkretny, nie brzmi jak slogan.

### Prompt 3 — Kalkulator oszczędności
> *„Dodaj do sekcji Problem wizualną kartę kalkulatora. 100 pracowników × 8000 zł = realny koszt ZUS po stronie pracodawcy, potem o 34% mniej po wdrożeniu SoCap. Styl: biała karta, zielony vs czerwony kolor liczb, bez wykresów — tylko cyfry."*

**Efekt:** Gotowy komponent `calcCard` bez dodatkowych bibliotek.

---

## Gdzie AI dało wartość, a gdzie poprawiałem ręcznie

**AI dało wartość:**
- Wygenerowanie kompletnego kodu (ok. 600 linii) bez błędów składniowych
- Copy wszystkich sekcji dopasowane do persony CFO
- Struktura lejka zgodna z best practices landing page
- Responsywny CSS bez osobnej biblioteki UI

**Poprawiałem ręcznie / kierowałem:**
- Dobór argumentów sprzedażowych (wiedza domenowa o ZUS i tokenach)
- Decyzja o kolorystyce (czarny CTA na końcu vs niebieski accent)
- Upewnienie się, że liczby w kalkulatorze są realistyczne
- Weryfikacja że Stripe API route używa poprawnej waluty PLN i unit_amount w groszach

---

## Stack — uzasadnienie wyborów

**Next.js 14** — App Router + Server Components pozwalają bezpiecznie ukryć klucz Stripe po stronie serwera (API route). Alternatywa HTML/JS wymagałaby osobnego backendu.

**Stripe** — najlepiej udokumentowany, test mode bez weryfikacji, Checkout hosted = zero PCI compliance po naszej stronie.

**Vercel** — zero-config deploy dla Next.js, automatyczny HTTPS, darmowy plan wystarczający.

**Brak UI library** — celowo. CSS Modules + CSS variables = lżejszy bundle, łatwiejsza kontrola nad designem, brak zależności.

---

## Czas wykonania

| Etap | Czas |
|---|---|
| Analiza zadania + plan | 20 min |
| Generowanie kodu z Claude | 45 min |
| Weryfikacja i drobne korekty | 30 min |
| Rejestracja kont (Stripe, Vercel, GitHub) | 20 min |
| Deploy + konfiguracja zmiennych env | 20 min |
| Testy end-to-end (kartą 4242…) | 15 min |
| README | 20 min |
| **Łącznie** | **~2h 50 min** |

---

## Uruchomienie lokalne

```bash
git clone <repo-url>
cd socap-landing
npm install
cp .env.local.example .env.local
# Uzupełnij klucze Stripe w .env.local
npm run dev
```

Otwórz http://localhost:3000

**Testowa karta Stripe:** `4242 4242 4242 4242` · dowolna data przyszła · dowolny CVV

---

## Deploy na Vercel

1. Wgraj repo na GitHub
2. vercel.com → Import Project → wybierz repo
3. Dodaj zmienne środowiskowe:
   - `STRIPE_SECRET_KEY` = `sk_test_...`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` = `pk_test_...`
   - `NEXT_PUBLIC_BASE_URL` = `https://twoj-projekt.vercel.app`
4. Deploy → gotowe
