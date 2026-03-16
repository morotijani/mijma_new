import { useState, useEffect } from 'react';
import './ComposerScreen.css';
import { api } from '../apiClient';

const HERITAGE_FILTERS = [
  { id: 'original', name: 'Original', class: '', tag: null },
  { id: 'kente', name: 'Royalty Frame', class: 'filter-kente', tags: ['Akan', 'Ashanti', 'Twi'] },
  { id: 'isi_agu', name: "Lion's Pride", class: 'filter-isi-agu', tags: ['Igbo'] },
  { id: 'ndebele', name: 'Beadwork Glow', class: 'filter-ndebele', tags: ['Zulu', 'Ndebele'] },
  { id: 'babban_riga', name: 'Desert Sun', class: 'filter-babban-riga', tags: ['Hausa', 'Fulani'] },
  { id: 'habesha', name: 'Habesha White', class: 'filter-habesha', tags: ['Amhara', 'Oromo'] },
  { id: 'shuka', name: 'Shuka Bold', class: 'filter-shuka', tags: ['Maasai', 'Kikuyu'] },
  { id: 'bogolan', name: 'Mudcloth Mood', class: 'filter-bogolan', tags: ['Mandinka', 'Bambara'] }
];

export default function ComposerScreen({ onNavigate }) {
  const [format, setFormat] = useState('text'); // text, vision, voice
  const [content, setContent] = useState('');
  const [isHustleMode, setIsHustleMode] = useState(false);
  const [price, setPrice] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isPublishing, setIsPublishing] = useState(false);
  const [userTags, setUserTags] = useState([]);
  const [activeFilter, setActiveFilter] = useState(HERITAGE_FILTERS[0]);
  const [sortedFilters, setSortedFilters] = useState(HERITAGE_FILTERS);
  const [privacyZone, setPrivacyZone] = useState('village'); // inner, heritage, village
  const [isSacred, setIsSacred] = useState(false); // Vanish mode

  useEffect(() => {
    try {
       const savedTags = JSON.parse(localStorage.getItem('mijma_setup_tags') || '[]');
       setUserTags(savedTags);
       
       // Sort filters to put recommendations first
       const recommended = [];
       const others = [];
       
       HERITAGE_FILTERS.forEach(f => {
         if (f.id === 'original') return;
         if (f.tags && f.tags.some(t => savedTags.includes(t))) {
            recommended.push({ ...f, isRecommended: true });
         } else {
            others.push(f);
         }
       });
       
       const newSorted = [HERITAGE_FILTERS[0], ...recommended, ...others];
       setSortedFilters(newSorted);
       if (recommended.length > 0) {
          setActiveFilter(recommended[0]); // Auto-apply their heritage filter
       }
    } catch (e) {
       console.error("Failed to parse tags", e);
    }
  }, []);

  const handlePublish = async () => {
    setIsPublishing(true);
    try {
      await api.posts.create({
        type: format,
        content,
        isMarketplace: isHustleMode,
        price,
        privacy: privacyZone,
        isSacred,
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
        <div className="privacy-selector-group">
           <select 
             className="privacy-select"
             value={privacyZone}
             onChange={(e) => setPrivacyZone(e.target.value)}
           >
              <option value="village">🌍 The Village Square (Public)</option>
              <option value="heritage">🏺 Heritage Circle (Tag Only)</option>
              <option value="inner">🛡️ Inner Circle (Clan Only)</option>
           </select>
        </div>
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
            <div className={`camera-viewfinder melanin-glow ${activeFilter.class}`}>
               <span className="camera-icon">📷</span>
               <p>Tap to take photo or video</p>
               
               {activeFilter.id !== 'original' && (
                 <button className="shop-the-look-btn">
                    🛍️ Shop this {activeFilter.name} look
                 </button>
               )}
            </div>
            
            <div className="filter-info-toast fade-in" key={activeFilter.id}>
               {activeFilter.isRecommended && <span className="recommended-badge">Your Roots</span>}
               {activeFilter.name}
            </div>

            <div className="filters-carousel">
               {sortedFilters.map(filter => (
                 <button 
                   key={filter.id}
                   className={`filter-thumb ${activeFilter.id === filter.id ? 'active' : ''} ${filter.class}-thumb`}
                   onClick={() => setActiveFilter(filter)}
                 >
                   <span className="filter-thumb-name">
                     {filter.id === 'original' ? 'Original' : filter.name.split(' ')[0]}
                   </span>
                 </button>
               ))}
            </div>
          </div>
        )}

        {format === 'voice' && (
          <div className={`voice-stage ${activeFilter.id !== 'original' ? activeFilter.class : 'filter-pan-african'}`}>
             <div className="griot-icon">🗣️</div>
             <h2>Share a Voice Note</h2>
             <p className="voice-instructions">Audio tweets play directly in the feed.</p>
             
             {isRecording && (
               <div className="griot-visualizer">
                 {[...Array(12)].map((_, i) => (
                   <div key={i} className="griot-bar" style={{ animationDelay: `${i * 0.1}s` }} />
                 ))}
               </div>
             )}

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

        {privacyZone !== 'village' && (
           <div className="sacred-toggle-area">
              <div className="hustle-labels">
                 <span className="hustle-title">🕊️ Sacred Setting (Vanish Mode)</span>
                 <span className="hustle-subtitle">Post disappears after being viewed once by intended kin.</span>
              </div>
              <label className="toggle-switch">
                <input 
                  type="checkbox" 
                  checked={isSacred} 
                  onChange={(e) => setIsSacred(e.target.checked)} 
                />
                <span className="toggle-slider"></span>
              </label>
           </div>
        )}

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
