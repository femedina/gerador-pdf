import { forwardRef } from 'react'

const Preview = forwardRef(function Preview({ htmlContent }, ref) {
  return (
    <section className="preview-section">
      <h2 className="section-title">Visualização</h2>
      <div className="preview-wrapper">
        <iframe
          ref={ref}
          title="Preview do HTML"
          className="preview-iframe"
          srcDoc={htmlContent}
          sandbox="allow-same-origin"
        />
      </div>
    </section>
  )
})

export default Preview
