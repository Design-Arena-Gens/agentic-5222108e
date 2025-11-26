import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Studio Audiovisual ? Texto para ?udio & Video Composer',
  description: 'Ferramentas profissionais para produ??o audiovisual em um s? lugar',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body className="min-h-screen bg-neutral-950 text-neutral-100 antialiased">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <header className="flex items-center justify-between mb-8">
            <a href="/" className="text-xl font-bold tracking-tight">Studio Audiovisual</a>
            <nav className="flex gap-4 text-sm">
              <a className="hover:text-brand-400 transition" href="/tts">Texto ? ?udio</a>
              <a className="hover:text-brand-400 transition" href="/composer">Video Composer</a>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}
