function Editor({ value, onChange }) {
  return (
    <section className="editor-section">
      <h2 className="section-title">Editor HTML</h2>
      <p className="section-hint">Edite o código abaixo</p>
      <textarea
        className="editor-textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        aria-label="Editor de HTML"
      />
    </section>
  )
}

export default Editor
