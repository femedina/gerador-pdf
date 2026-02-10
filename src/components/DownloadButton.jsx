import { useState } from 'react'
import html2pdf from 'html2pdf.js'

function DownloadButton({ iframeRef }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleDownload = async () => {
    setError(null)
    const iframe = iframeRef?.current
    if (!iframe?.contentDocument?.body) {
      setError('Visualização não disponível. Verifique o HTML.')
      return
    }

    setLoading(true)
    try {
      const element = iframe.contentDocument.body
      await html2pdf().set({
        margin: 10,
        filename: 'documento.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      }).from(element).save()
    } catch (err) {
      setError(err?.message || 'Erro ao gerar o PDF.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="download-area">
      <button
        type="button"
        className="download-button"
        onClick={handleDownload}
        disabled={loading}
        aria-busy={loading}
      >
        {loading ? 'Gerando PDF…' : 'Baixar PDF'}
      </button>
      {error && <p className="download-error" role="alert">{error}</p>}
    </div>
  )
}

export default DownloadButton
