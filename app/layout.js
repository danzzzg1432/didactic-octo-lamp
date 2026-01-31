import './globals.css'

export const metadata = {
  title: 'Didactic Octo Lamp',
  description: 'A Next.js web application',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
