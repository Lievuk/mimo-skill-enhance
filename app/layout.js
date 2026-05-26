import './globals.css'

export const metadata = {
  title: 'MiMo Skill Enhance',
  description: 'MiMo Skill Enhance',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <div className="container">
          <h1>MiMo Skill Enhance</h1>
          <p className="sub">AI-powered text enhancement and style transformation capability</p>
          {children}
          <footer>Powered by MiMo AI • Token Grant 100T</footer>
        </div>
      </body>
    </html>
  )
}