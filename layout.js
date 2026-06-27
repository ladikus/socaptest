import './globals.css'

export const metadata = {
  title: 'SoCap Onboarding Call — Konsultacja tokenowa',
  description: 'Dowiedz się, jak obniżyć koszty ZUS o 30–50% dzięki systemowi tokenów SoCap. 60-minutowa konsultacja z ekspertem.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  )
}
