// client/src/App.jsx
import React, { useState } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import './App.css';

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult("");
    }
  };

  const handleAnalyze = async () => {
    if (!image) return alert("कृपया पहले फोटो चुनें!");

    setLoading(true);
    const formData = new FormData();
    formData.append('image', image);

    try {
      const response = await axios.post('http://localhost:5000/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(response.data.result);
    } catch (error) {
      console.error(error);
      alert("सर्वर से संपर्क नहीं हो पाया। कृपया दोबारा कोशिश करें।");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setPreview(null);
    setResult("");
  };

  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">🌱 Kisan Sahayak AI</div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="card upload-card">
          <h2>पौधे की जांच करें</h2>
          <p className="subtitle">अपनी फसल की फोटो अपलोड करें और तुरंत इलाज पाएं।</p>
          
          <div className="upload-area">
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageChange} 
              id="fileInput"
              hidden
            />
            
            {!preview ? (
              <label htmlFor="fileInput" className="upload-label">
                <span className="icon">📸</span>
                <span>फोटो खींचें या अपलोड करें</span>
              </label>
            ) : (
              <div className="preview-container">
                <img src={preview} alt="Preview" className="preview-image" />
                <button onClick={handleReset} className="reset-btn">❌ दूसरी फोटो लें</button>
              </div>
            )}
          </div>

          <button 
            onClick={handleAnalyze} 
            disabled={loading || !image}
            className={`analyze-btn ${loading ? 'disabled' : ''}`}
          >
            {loading ? (
              <span className="loader">⏳ जांच हो रही है...</span>
            ) : (
              "🔍 बीमारी पहचानें"
            )}
          </button>
        </div>

        {/* Result Section */}
        {result && (
          <div className="card result-card">
            <h3>📊 जांच रिपोर्ट</h3>
            <div className="markdown-content">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
            <div className="disclaimer">
              ⚠️ नोट: यह AI सुझाव है। गंभीर समस्या होने पर कृषि विशेषज्ञ से मिलें।
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>Made for Indian Farmers 🇮🇳 | Kisan Sahayak Project</p>
      </footer>
    </div>
  );
}

export default App;