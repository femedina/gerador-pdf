import { useState, useRef, useEffect } from 'react'
import { defaultHtml } from './constants/defaultHtml'
import Editor from './components/Editor'
import Preview from './components/Preview'
import DownloadButton from './components/DownloadButton'
import ThemeToggle from './components/ThemeToggle'

function App() {
  const [htmlContent, setHtmlContent] = useState(defaultHtml)
  const [theme, setTheme] = useState('light')
  const previewIframeRef = useRef(null)

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <div className={`app app--${theme}`}>
      <header className="app-header">
        <h1>Gerador de PDF</h1>
        <div className="header-actions">
          <ThemeToggle theme={theme} onThemeChange={setTheme} />
          <DownloadButton iframeRef={previewIframeRef} />
        </div>
      </header>
      <main className="app-main">
        <Editor value={htmlContent} onChange={setHtmlContent} />
        <Preview ref={previewIframeRef} htmlContent={htmlContent} />
      </main>
    </div>
  )
}

export default App
