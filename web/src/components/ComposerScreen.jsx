import { useState } from 'react';
import './ComposerScreen.css';
import { api } from '../apiClient';

export default function ComposerScreen({ onNavigate }) {
  const [format, setFormat] = useState('text'); // text, vision, voice
  const [content, setContent] = useState('');
  const [isHustleMode, setIsHustleMode] = useState(false);
  const [price, setPrice] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isPublishing, setIsPublishing] = useState(false);

  const handlePublish = async () => {
    setIsPublishing(true);
    try {
      await api.posts.create({
        type: format,
        content,
        isMarketplace: isHustleMode,
        price,
      });
      onNavigate('feed');
    } catch (err) {
      console.error('Failed to create post:', err);
      // Fallback for MVP
      onNavigate('feed');
    }
    setIsPublishing(false);
  };

  const toggleRecording = () => {
     if (isRecording) {
        setIsRecording(false);
        setRecordingTime(0); // Mock stop
     } else {
        setIsRecording(true);
        // Mock timer start would go here
     }
  };

  return (
    <div className="composer-container">
      <header className="composer-header">
        <button className="icon-btn" onClick={() => onNavigate('feed')}>✕</button>
        <h2 className="header-title">Share with the Village</h2>
        <button 
           className="btn-publish" 
           disabled={(!content && format === 'text') || isPublishing}
           onClick={handlePublish}
        >
           {isPublishing ? 'Sharing...' : 'Post'}
        </button>
      </header>

      <div className="format-tabs">
        <button 
          className={`tab-btn ${format === 'text' ? 'active' : ''}`}
          onClick={() => setFormat('text')}
        >
          📝 Text
        </button>
        <button 
          className={`tab-btn ${format === 'vision' ? 'active' : ''}`}
          onClick={() => setFormat('vision')}
        >
          📸 Vision
        </button>
        <button 
          className={`tab-btn ${format === 'voice' ? 'active' : ''}`}
          onClick={() => setFormat('voice')}
        >
          🎙️ Voice
        </button>
      </div>

      <div className="composer-body">
        {format === 'text' && (
          <textarea
            className="composer-textarea"
            placeholder="What's happening in your village?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            autoFocus
          />
        )}

        {format === 'vision' && (
          <div className="vision-stage">
            <div className="camera-viewfinder">
               <span className="camera-icon">📷</span>
               <p>Tap to take photo or video</p>
            </div>
            <div className="filters-carousel">
               <div className="filter-thumb active">Original</div>
               <div className="filter-thumb">Sahara</div>
               <div className="filter-thumb">Lagos Night</div>
               <div className="filter-thumb">Kente Warm</div>
            </div>
          </div>
        )}

        {format === 'voice' && (
          <div className="voice-stage">
             <div className="griot-icon">🗣️</div>
             <h2>Share a Voice Note</h2>
             <p className="voice-instructions">Audio tweets play directly in the feed.</p>
             
             <button 
                className={`record-btn ${isRecording ? 'recording' : ''}`}
                onClick={toggleRecording}
             >
                {isRecording ? '⏹' : '🎙️'}
             </button>
             {isRecording && <p className="recording-time">00:0{recordingTime}</p>}
          </div>
        )}
      </div>

      <div className="composer-footer">
        <div className="hustle-toggle-area">
           <div className="hustle-labels">
              <span className="hustle-title">🛍️ Marketplace Lite</span>
              <span className="hustle-subtitle">Add a WhatsApp button to this post</span>
           </div>
           <label className="toggle-switch">
             <input 
               type="checkbox" 
               checked={isHustleMode} 
               onChange={(e) => setIsHustleMode(e.target.checked)} 
             />
             <span className="toggle-slider"></span>
           </label>
        </div>

        {isHustleMode && (
           <div className="price-input-area fade-in">
              <span className="currency-symbol">Price:</span>
              <input 
                 type="text" 
                 className="price-input" 
                 placeholder="e.g. ₦15000"
                 value={price}
                 onChange={(e) => setPrice(e.target.value)}
              />
           </div>
        )}

        {format !== 'text' && (
          <div className="caption-input-area">
            <input 
               type="text" 
               className="caption-input" 
               placeholder="Add a caption..."
               value={content}
               onChange={(e) => setContent(e.target.value)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
