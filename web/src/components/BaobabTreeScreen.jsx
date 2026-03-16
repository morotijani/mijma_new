import { useState, useEffect } from 'react';
import './BaobabTreeScreen.css';

// Mock Graph Data for the prototype
const MOCK_LINEAGE = {
  roots: [
    { id: 'r1', name: 'Odegbami (1890)', oriki: 'Akinrogun', type: 'ancestor', origin: 'Oyo Empire', voice: true },
    { id: 'r2', name: 'Abebi (1895)', oriki: 'Iya Oloja', type: 'ancestor', origin: 'Ife', voice: false }
  ],
  trunk: [
    { id: 't1', name: 'Oluwaseun', oriki: 'Omo Erin', type: 'parent', origin: 'Lagos', voice: true },
    { id: 't2', name: 'Folashade', oriki: 'Arike', type: 'parent', origin: 'Ibadan', voice: true }
  ],
  branches: [
    { id: 'b1', name: 'Amara (You)', oriki: 'Techie', type: 'current', origin: 'Lagos/London', voice: true, posts: 12 },
    { id: 'b2', name: 'Tunde', oriki: 'The Builder', type: 'sibling', origin: 'Lagos', voice: false, posts: 4 }
  ],
  leaves: [
    { id: 'l1', authorId: 'b1', content: 'Just deployed the new app!', time: '2h' },
    { id: 'l2', authorId: 'b2', content: 'Site inspection at Eko Atlantic.', time: '5h' }
  ]
};

export default function BaobabTreeScreen({ onNavigate }) {
  const [timeSlider, setTimeSlider] = useState(50); // 0 = Deep Roots, 100 = Modern Leaves
  const [activeNode, setActiveNode] = useState(null); // The Legacy Card view
  const [memoryPulse, setMemoryPulse] = useState(false);

  // Trigger a visual pulse effect occasionally to simulate the "living" aspect
  useEffect(() => {
    const interval = setInterval(() => {
      setMemoryPulse(true);
      setTimeout(() => setMemoryPulse(false), 2000);
    }, 15000); // Pulse every 15s
    return () => clearInterval(interval);
  }, []);

  const handleNodeClick = (node) => {
    setActiveNode(node);
  };

  const calculateOpacity = (era) => {
    // 0-33: Roots are visible
    // 34-66: Trunk is visible
    // 67-100: Branches/Leaves are visible
    if (era === 'roots') return timeSlider < 60 ? 1 : 0.2;
    if (era === 'trunk') return timeSlider > 20 && timeSlider < 80 ? 1 : 0.2;
    if (era === 'branches') return timeSlider > 40 ? 1 : 0.2;
    return 1;
  };

  return (
    <div className="baobab-container">
      <header className="baobab-header">
        <button className="icon-btn back-btn" onClick={() => onNavigate('feed')}>←</button>
        <h1 className="brand-name baobab-title">The Living Baobab</h1>
        <button className="icon-btn action-btn glow-link-btn" title="Discover Clan Link">🔗</button>
      </header>

      {/* Main Graph Arena */}
      <main className="tree-arena">
         <div className={`energy-pulse ${memoryPulse ? 'active' : ''}`}></div>

         {/* Rendering an abstracted radial view (CSS grid/flex simplified for MVP) */}
         <div className="tree-layers">
            {/* The Roots (Bottom/Center) */}
            <div className="layer layer-roots" style={{ opacity: calculateOpacity('roots') }}>
               <div className="layer-label">The Roots (Ancestors)</div>
               <div className="node-group">
                 {MOCK_LINEAGE.roots.map(node => (
                   <div key={node.id} className="baobab-node root-node" onClick={() => handleNodeClick(node)}>
                      <div className="node-avatar">🏛️</div>
                      <span className="node-name">{node.name}</span>
                   </div>
                 ))}
               </div>
            </div>

            {/* The Trunk */}
            <div className="layer layer-trunk" style={{ opacity: calculateOpacity('trunk') }}>
               <div className="layer-label">The Trunk (Parents & Union)</div>
               <div className="node-group">
                 {MOCK_LINEAGE.trunk.map(node => (
                   <div key={node.id} className="baobab-node trunk-node" onClick={() => handleNodeClick(node)}>
                      <div className="node-avatar">👨‍👩‍👧</div>
                      <span className="node-name">{node.name}</span>
                   </div>
                 ))}
               </div>
            </div>

            {/* The Branches */}
            <div className="layer layer-branches" style={{ opacity: calculateOpacity('branches') }}>
               <div className="layer-label">The Branches (Current Gen)</div>
               <div className="node-group">
                 {MOCK_LINEAGE.branches.map(node => (
                   <div key={node.id} className="baobab-node branch-node" onClick={() => handleNodeClick(node)}>
                      <div className="node-avatar highlight">A</div>
                      <span className="node-name">{node.name}</span>
                   </div>
                 ))}
               </div>
            </div>

            {/* Simulated Leaves (Posts appearing above branches if time > 80) */}
            {timeSlider > 80 && (
              <div className="layer layer-leaves fade-in">
                 {MOCK_LINEAGE.leaves.map(leaf => (
                   <div key={leaf.id} className="story-leaf">
                      🍃 "{leaf.content}" - <span>{leaf.time}</span>
                   </div>
                 ))}
              </div>
            )}
         </div>
      </main>

      {/* Time-Travel Slider */}
      <div className="time-slider-container">
         <span className="time-label">Deep Roots</span>
         <input 
           type="range" 
           min="0" 
           max="100" 
           value={timeSlider} 
           onChange={(e) => setTimeSlider(parseInt(e.target.value))}
           className="time-slider"
         />
         <span className="time-label">The Now</span>
      </div>

      {/* The Legacy Node (Profile Card Modal) */}
      {activeNode && (
        <div className="legacy-card-overlay" onClick={() => setActiveNode(null)}>
           <div className="legacy-card" onClick={e => e.stopPropagation()}>
              <button className="close-legacy" onClick={() => setActiveNode(null)}>✕</button>
              
              <div className="legacy-header">
                 <div className="legacy-avatar">{activeNode.name.charAt(0)}</div>
                 <div>
                    <h2>{activeNode.name}</h2>
                    <p className="oriki-title">Praise Name: <strong>{activeNode.oriki}</strong></p>
                 </div>
              </div>

              <div className="legacy-body">
                 <div className="legacy-detail">
                    <span className="detail-icon">📍</span>
                    <span className="detail-text">Origin: {activeNode.origin}</span>
                 </div>
                 
                 {activeNode.voice && (
                   <div className="legacy-detail voice-signature">
                      <span className="detail-icon">🎙️</span>
                      <div className="voice-player">
                         <button className="play-sig-btn">▶</button>
                         <span className="detail-text">Listen to Signature Voice Greeting</span>
                         <div className="mini-waveform">|||I|||I||</div>
                      </div>
                   </div>
                 )}

                 {activeNode.type === 'ancestor' && (
                    <div className="legacy-archive">
                       <h3>Griot Archive (2 Stories)</h3>
                       <div className="archive-item">📜 The Migration Story (1950)</div>
                       <div className="archive-item">🦉 The Proverb of the River</div>
                    </div>
                 )}
                 {activeNode.type !== 'ancestor' && (
                    <div className="legacy-archive">
                       <h3>Recent Leaves (Posts)</h3>
                       <div className="archive-item">📸 Shared a photo • 2 days ago</div>
                    </div>
                 )}
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
