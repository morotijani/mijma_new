import { useState } from 'react';
import './IdentitySetupScreen.css';

const LANGUAGES = [
  'Swahili', 'Zulu', 'Shona', 'Lingala', // Bantu Core
  'Yoruba', 'Igbo', 'Twi', 'Wolof', // West-Atlantic
  'Amharic', 'Arabic', 'Hausa', 'Oromo', // Afroasiatic
  'English', 'French', 'Portuguese' // European
];

const REGIONS = [
  { id: 'west', name: 'West Africa', tags: ['Yoruba', 'Igbo', 'Akan', 'Wolof', 'Fulani', 'Mandinka', 'Ga'] },
  { id: 'east', name: 'East Africa', tags: ['Ganda', 'Kikuyu', 'Oromo', 'Amhara', 'Somali', 'Hutu', 'Tutsi'] },
  { id: 'south', name: 'Southern Africa', tags: ['Zulu', 'Xhosa', 'Shona', 'Tswana', 'Ndebele', 'San', 'Chewa'] },
  { id: 'central', name: 'Central Africa', tags: ['Kongo', 'Luba', 'Fang', 'Bamileke', 'Teke', 'Gbaya'] },
  { id: 'north', name: 'North Africa', tags: ['Amazigh', 'Egyptian', 'Nubian', 'Tuareg', 'Sahrawi'] },
  { id: 'pan', name: 'Pan-African / Diaspora', tags: ['African American', 'Afro-Caribbean', 'Afro-Latino', 'Afro-European', 'General African'] }
];

export default function IdentitySetupScreen({ onContinue }) {
  const [step, setStep] = useState(1); // 1: Language, 2: Region, 3: Tags
  
  // State for selections
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [selectedTags, setSelectedTags] = useState([]);

  const handleNextStep = () => {
    if (step === 3) {
      localStorage.setItem('mijma_setup_language', selectedLanguage);
      localStorage.setItem('mijma_setup_region', selectedRegion);
      localStorage.setItem('mijma_setup_tags', JSON.stringify(selectedTags));
      onContinue('avatar_setup');
    } else {
      setStep(step + 1);
    }
  };

  const currentRegionData = REGIONS.find(r => r.id === selectedRegion);

  return (
    <div className="identity-container">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${(step / 3) * 100}%` }}></div>
      </div>

      <div className="identity-content">
        {step === 1 && (
          <div className="fade-in-up">
            <h1 className="step-title">Set your Home Voice</h1>
            <p className="step-subtitle">What language do you speak at home? This helps us auto-translate your village feed.</p>
            
            <div className="grid-options">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  className={`option-btn ${selectedLanguage === lang ? 'selected' : ''}`}
                  onClick={() => setSelectedLanguage(lang)}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="fade-in-up">
            <h1 className="step-title">Where are your roots?</h1>
            <p className="step-subtitle">Select the region that represents your heritage.</p>
            
            <div className="list-options">
              {REGIONS.map((region) => (
                <button
                  key={region.id}
                  className={`list-option-btn ${selectedRegion === region.id ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedRegion(region.id);
                    setSelectedTags([]); // reset tags when region changes
                    setTimeout(() => setStep(3), 300); // auto-advance smoothly
                  }}
                >
                  <span className="region-name">{region.name}</span>
                  <span className="arrow">→</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="fade-in-up">
            <h1 className="step-title">Represent your People</h1>
            <p className="step-subtitle">Choose one or more heritage tags to display on your profile.</p>
            
            <div className="tags-grid">
              {currentRegionData?.tags.map((tag) => (
                <button
                  key={tag}
                  className={`tag-btn ${selectedTags.includes(tag) ? 'selected' : ''}`}
                  onClick={() => {
                    if (selectedTags.includes(tag)) {
                      setSelectedTags(selectedTags.filter(t => t !== tag));
                    } else {
                      setSelectedTags([...selectedTags, tag]);
                    }
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="identity-footer">
         <button 
           className="btn-ghost" 
           onClick={() => step > 1 ? setStep(step - 1) : onContinue('welcome')}
         >
           Back
         </button>
         
         <button 
           className="btn-primary" 
           onClick={handleNextStep}
           disabled={
             (step === 1 && !selectedLanguage) || 
             (step === 2 && !selectedRegion) ||
             (step === 3 && selectedTags.length === 0)
           }
         >
           {step === 3 ? 'Continue to Profile' : 'Next Step'}
         </button>
      </div>
    </div>
  );
}
