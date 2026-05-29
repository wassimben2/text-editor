import { useState } from 'react'
import './App.css'

export default function Editor() {
  const [content, setContent] = useState('')
  const [fileName, setFileName] = useState('untitled.txt')
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [zoomLevel, setZoomLevel] = useState(1)
  const [isBold, setIsBold] = useState(false)
  const [colorIndex, setColorIndex] = useState(0)

  const colors = ['#1b1b1b', '#0f4c81', '#8b1e3f', '#2f6f4e', '#6a3ea1']

  const toggleZoom = () => {
    setZoomLevel((currentZoom) => {
      const nextZoom = currentZoom >= 1.4 ? 1 : Number((currentZoom + 0.1).toFixed(1))
      return nextZoom
    })
  }
  const toggleZoomminus = () => {
    setZoomLevel((currentZoom) => {
      const nextZoom = currentZoom <= 0.6 ? 1 : Number((currentZoom - 0.1).toFixed(1))
      return nextZoom
    }
    )
  }

  const toggleBold = () => {
    setIsBold((currentBold) => !currentBold)
  }

  const changeColor = () => {
    setColorIndex((currentIndex) => (currentIndex + 1) % colors.length)
  }
  

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    const text = await file.text()
    setContent(text)
    setFileName(file.name)
    setStatusMessage(`Opened ${file.name}`)
  }

  const handleSave = () => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = fileName || 'untitled.txt'
    link.click()

    URL.revokeObjectURL(url)
    setStatusMessage(`Saved ${link.download}`)
  }

  return (
    <main className="editor-shell">
      <header className="editor-topbar">
        <a className="topbar-brand" href="/" aria-label="Text Editor App home">
          <span className="brand-mark">TE</span>
          <span>
            <strong>Text Editor App</strong>
            <small>Editor workspace</small>
          </span>
        </a>

        <nav className="editor-nav" aria-label="Editor navigation">
          <a href="/">Home</a>
          <a href="/login">Login</a>
          <a href="/verify-email">Verify</a>
        </nav>

        <div className="editor-actions">
          <label className="editor-button secondary" htmlFor="file-input">
            Open file
          </label>
          <a className="editor-button secondary" href="/profile">
            Profile
          </a>
          <button type="button" className="editor-button primary" onClick={handleSave}>
            Download
          </button>
        </div>
      </header>

      <section className="editor-page">
        <input
          id="file-input"
          type="file"
          accept=".txt,.md,.json,.csv,.log,text/plain"
          onChange={handleFileChange}
          className="editor-file-input"
        />

        <div className="editor-info-row">
          <div>
            <p className="editor-label">File opened</p>
            <strong>{fileName}</strong>
          </div>
          <div>
            <p className="editor-label">Status</p>
            <strong>{statusMessage || 'Ready to edit'}</strong>
          </div>
        </div>

        <div className="editor-format-bar" aria-label="Formatting toolbar">
          <button type="button" className="editor-format-button" onClick={changeColor}>
            Color
          </button>

          <button type="button" className="editor-format-button" onClick={toggleZoom}>
            Zoom +
          </button>
               <button type="button" className="editor-format-button" onClick={toggleZoomminus}>
            Zoom -
          </button>

          <button type="button" className="editor-format-button" onClick={toggleBold}>
            Bold
          </button>
        </div>

        <textarea
          className="editor-textarea"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Open a text file or start typing here..."
          spellCheck={false}
          style={{
            fontSize: `${zoomLevel}rem`,
            fontWeight: isBold ? 700 : 400,
            color: colors[colorIndex],
          }}
          autoFocus
        />
      </section>
    </main>
  )
}
