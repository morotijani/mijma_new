import { useState, useRef } from 'react';
import './AvatarSetupScreen.css';
import { api } from '../apiClient';

const FRAMES = [
  { id: 'none', name: 'Original', class: 'frame-none' },
  { id: 'sahel', name: 'Sahel', class: 'frame-sahel' },
  { id: 'zulu', name: 'Ndebele', class: 'frame-ndebele' },
  { id: 'kente', name: 'Kente', class: 'frame-kente' },
];

export default function AvatarSetupScreen({ onContinue }) {
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [selectedFrame, setSelectedFrame] = useState('none');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create a local URL for the image preview
      const previewUrl = URL.createObjectURL(file);
      setAvatarPreview(previewUrl);
    }
  };

  const handleFinish = async () => {
    setLoading(true);
    setError(null);

    const language = localStorage.getItem('mijma_setup_language');
    const region = localStorage.getItem('mijma_setup_region');
    const tags = JSON.parse(localStorage.getItem('mijma_setup_tags') || '[]');

    try {
      await api.profile.save({
        displayName: `User_${Math.floor(Math.random() * 1000)}`, // Default MVP name
        handle: `user${Math.floor(Math.random() * 10000)}`,
        bio,
        frameId: selectedFrame,
        language,
        region,
        tags
      });
      
      onContinue('feed');
    } catch (err) {
      setError(err.message || 'Failed to finish profile setup');
    }
    
    setLoading(false);
  };

  return (
    <div className="avatar-container">
      <div className="auth-header" style={{ padding: '24px' }}>
        <button onClick={() => onContinue('cultural_setup')} className="back-button">← Back</button>
      </div>

      <div className="avatar-content fade-in-up">
        <h1 className="step-title" style={{ textAlign: 'center' }}>Show Your Face</h1>
        <p className="step-subtitle" style={{ textAlign: 'center', marginBottom: '40px' }}>
          Add a photo and frame that represents your hustle.
        </p>

        {error && <p style={{color: '#ff3b30', textAlign: 'center'}}>{error}</p>}

        <div className="avatar-upload-area">
          <div className={`avatar-preview-container ${FRAMES.find(f => f.id === selectedFrame).class}`}>
            <div 
              className="avatar-preview" 
              style={{ backgroundImage: avatarPreview ? `url(${avatarPreview})` : 'none' }}
            >
              {!avatarPreview && <span className="upload-icon">+</span>}
            </div>
          </div>
          <button className="btn-upload" onClick={() => fileInputRef.current.click()}>
            {avatarPreview ? 'Change Photo' : 'Upload Photo'}
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageChange} 
            accept="image/*" 
            style={{ display: 'none' }} 
          />
        </div>

        <div className="frames-section">
          <p className="section-label">Heritage Frame</p>
          <div className="frames-scroll">
            {FRAMES.map(frame => (
              <button
                key={frame.id}
                className={`frame-btn ${selectedFrame === frame.id ? 'selected' : ''}`}
                onClick={() => setSelectedFrame(frame.id)}
              >
                <div className={`frame-thumb ${frame.class}`}></div>
                <span className="frame-name">{frame.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bio-section">
          <div className="bio-header">
            <p className="section-label">Your Digital Hustle (Bio)</p>
            <span className="char-count">{bio.length}/160</span>
          </div>
          <textarea
            className="bio-input"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell the village who you are and what you do..."
            maxLength={160}
          />
        </div>
      </div>

      <div className="identity-footer">
         <button className="btn-ghost" onClick={() => onContinue('feed')}>Skip for now</button>
         <button 
           className="btn-primary" 
           onClick={handleFinish}
           disabled={loading}
         >
           {loading ? 'Creating Identity...' : 'Enter the Village'}
         </button>
      </div>
    </div>
  );
}
