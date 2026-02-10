# Gerador de PDF

Aplicação web para editar HTML em tempo real e exportar o resultado como PDF. Inclui preview ao vivo, tema claro/escuro e download em um clique.

![Página inicial do Gerador de PDF](screenshot.png)

## Tecnologias

- **React 18** – interface e estado da aplicação
- **Vite 6** – build e dev server
- **html2pdf.js** – geração de PDF a partir do HTML (html2canvas + jsPDF)
- **JavaScript (ESM)** – módulos ES e JSX

## Estrutura do projeto

```
gerador-pdf/
├── index.html          # Página principal (entry HTML)
├── package.json        # Dependências e scripts
├── vite.config.js      # Configuração do Vite
├── src/
│   ├── main.jsx        # Ponto de entrada React
│   ├── App.jsx         # Componente raiz e estado global
│   ├── App.css         # Estilos globais e temas
│   ├── components/
│   │   ├── Editor.jsx      # Editor de HTML
│   │   ├── Preview.jsx     # Preview do HTML em iframe
│   │   ├── DownloadButton.jsx  # Botão de download em PDF
│   │   └── ThemeToggle.jsx # Alternância tema claro/escuro
│   └── constants/
│       └── defaultHtml.js # HTML inicial do editor
├── dist/               # Build de produção (gerado pelo Vite)
└── .vscode/            # Configurações do editor (opcional)
```

## Como rodar

### Pré-requisitos

- Node.js (recomendado v18+)
- npm

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Abre em `http://localhost:5173` (ou a porta indicada no terminal).

### Build para produção

```bash
npm run build
```

Artefatos em `dist/`.

### Preview do build

```bash
npm run preview
```

Serve a pasta `dist/` localmente para testar o build.

## Uso

1. Edite o HTML no painel esquerdo.
2. Acompanhe o resultado no preview à direita.
3. Use **Baixar PDF** para gerar e baixar o PDF.
4. Use o ícone de tema no header para alternar entre claro e escuro.

## Scripts disponíveis

| Script    | Descrição                    |
|-----------|------------------------------|
| `npm run dev`     | Sobe o servidor de desenvolvimento |
| `npm run build`   | Gera o build de produção     |
| `npm run preview` | Serve o build localmente     |
