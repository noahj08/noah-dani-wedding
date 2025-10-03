import './globals.css'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import ThemeProvider from '@/components/ThemeProvider'

export const metadata = {
  title: 'Noah + Dani — 09/26/2026',
  description: 'Wedding details for Noah & Dani in San Francisco, CA',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <NavBar />
          <main className="min-h-[60vh]">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
