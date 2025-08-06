import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

function App() {
  const [markdown, setMarkdown] = useState('');
  const [pdfFile, setPdfFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState('light');
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const convertPdfToMarkdown = useCallback(async (file) => {
    if (!file) return;

    setIsLoading(true);
    setMarkdown('');
    setPdfFile(file);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:5001/convert', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to convert PDF');
      }

      const data = await response.json();
      setMarkdown(data.markdown);
    } catch (error) {
      console.error('Error converting PDF:', error);
      alert('Failed to convert PDF. Please make sure the backend server is running and the file is a valid PDF.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      convertPdfToMarkdown(file);
    }
  };

  const downloadMarkdown = () => {
    if (!markdown) {
      alert('No markdown to download.');
      return;
    }

    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = pdfFile ? `${pdfFile.name.replace('.pdf', '')}.md` : 'converted.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
      convertPdfToMarkdown(file);
    }
  };

  return (
    <div className={`App ${theme}`}>
      <header className="App-header">
        <h1>PDF to Markdown</h1>
        <div className="header-controls">
          <button onClick={downloadMarkdown} disabled={!markdown || isLoading}>
            Download .md
          </button>
          <button onClick={toggleTheme}>
            {theme === 'light' ? 'Dark' : 'Light'} Mode
          </button>
        </div>
      </header>
      <main className="App-main">
        <div 
          className={`file-input-container ${isDragging ? 'dragging' : ''}`}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <label htmlFor="pdf-upload" className="file-upload-label">
            {isLoading ? (
              'Converting...'
            ) : (
              <>
                <p>{pdfFile ? pdfFile.name : 'Drag & drop a PDF here, or click to select'}</p>
                {isDragging && <p>Release to upload</p>}
              </>
            )}
          </label>
          <input id="pdf-upload" type="file" onChange={handleFileChange} accept=".pdf" />
        </div>
        <div className="preview-container">
          <textarea
            className="markdown-preview"
            value={markdown}
            readOnly
            placeholder="Markdown preview will appear here..."
          />
        </div>
      </main>
    </div>
  );
}

export default App;