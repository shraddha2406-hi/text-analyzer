import { useState } from 'react';
import './App.css';

function App() {
  // text typed by the user
  const [text, setText] = useState('');

  // result shown after clicking "Analyze" (null = nothing yet)
  const [result, setResult] = useState(null);

  // ---- live stats, calculated every time text changes ----
  const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  const chars = text.length;
  const readTime = Math.ceil(words / 200) || 0;

  // ---- runs when Analyze button is clicked ----
  const handleAnalyze = () => {
    // this is a MOCK result for now (fake data)
    // later you can replace this with a real API call to your ML model
    setResult({
      verdict: 'Positive',
      confidence: 87,
    });
  };

  return (
    <div className="input-card">
      <h1>Text Insight Analyzer</h1>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste text to analyze..."
      />

      <div className="stats">
        <span>{words} words</span>
        <span>{chars} characters</span>
        <span>{readTime} min read</span>
      </div>

      <button onClick={handleAnalyze} disabled={!text.trim()}>
        Analyze
      </button>

      {/* only show the result card if result is not null */}
      {result && (
        <div className={`result-card ${result.verdict.toLowerCase()}`}>
          <strong>{result.verdict}</strong> — {result.confidence}% confidence
        </div>
      )}
    </div>
  );
}

export default App;