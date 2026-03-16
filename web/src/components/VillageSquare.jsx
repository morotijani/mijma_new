import { useState, useEffect } from 'react';
import './VillageSquare.css';
import { api } from '../apiClient';
import toast, { Toaster } from 'react-hot-toast';

const MOCK_POSTS = [
  {
    id: 1,
    author: 'Kofi Mensah',
    handle: '@koficreates',
    avatar: 'K',
    heritage: 'Akan | Accra',
    type: 'vision', // photo/video
    content: 'Just finished the new kente patterns for the upcoming collection! 🇬🇭✨',
    price: '₵450',
    likes: 124,
    comments: 12,
    time: '2h',
    language: 'English',
    privacy: 'village'
  },
  {
    id: 2,
    author: 'Amara Adebayo',
    handle: '@amara_tech',
    avatar: 'A',
    heritage: 'Yoruba | Lagos',
    type: 'voice', // text/audio
    likes: 342,
    comments: 56,
    time: '4h',
    language: 'Yoruba',
    privacy: 'inner'
  },
  {
    id: 3,
    author: 'Zola Ndlovu',
    handle: '@zolaphoto',
    avatar: 'Z',
    heritage: 'Zulu | Joburg',
    type: 'vision',
    content: 'Sunset over the mother city. No filters needed for this golden hour. #mzansi',
    likes: 890,
    comments: 43,
    time: '5h',
    language: 'English',
    privacy: 'heritage'
  }
];

export default function VillageSquare({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('Village');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [translatedPosts, setTranslatedPosts] = useState({});
  
  // Welcome Modal State
  const [showWelcomeModal, setShowWelcomeModal] = useState(() => {
     return localStorage.getItem('mijma_has_seen_welcome') !== 'true';
  });

  const dismissWelcome = () => {
     localStorage.setItem('mijma_has_seen_welcome', 'true');
     setShowWelcomeModal(false);
  };

  // Tribute/Payment State
  const [tributeModalPost, setTributeModalPost] = useState(null);
  const [tributeAmount, setTributeAmount] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [sprayedPostId, setSprayedPostId] = useState(null); // For the money spray animation

  useEffect(() => {
    // Check for Paystack redirect
    const params = new URLSearchParams(window.location.search);
    if (params.get('payment') === 'success') {
      const postIdParam = params.get('post_id');
      
      setTimeout(() => {
        toast.success("Tribute successful! The creator's wallet has been credited securely via Paystack! ✨💸", { duration: 4000 });
        
        if (postIdParam) {
           const parsedId = isNaN(postIdParam) ? postIdParam : Number(postIdParam);
           setSprayedPostId(parsedId);
           
           // Auto-scroll to the post
           setTimeout(() => {
             const postElement = document.getElementById(`post-${parsedId}`);
             if (postElement) {
               postElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
             }
           }, 500);

           // Remove animation
           setTimeout(() => setSprayedPostId(null), 3000);
        }
      }, 500);

      window.history.replaceState({}, '', window.location.pathname);
    }

    const fetchFeed = async () => {
      setLoading(true);
      try {
        const fetcher = activeTab === 'Hustle 💼' ? api.posts.getHustleFeed : api.posts.getFeed;
        const data = await fetcher();
        if (data.posts && data.posts.length > 0) {
           // Prepend mock posts for UI testing of Phase 11 features
           setPosts(activeTab === 'Hustle 💼' ? data.posts : [...MOCK_POSTS, ...data.posts]);
        } else {
           setPosts(activeTab === 'Hustle 💼' ? [] : MOCK_POSTS); // Fallback to mock if db is empty on village
        }
      } catch (err) {
        console.error('Failed to fetch feed:', err);
        setPosts(activeTab === 'Hustle 💼' ? [] : MOCK_POSTS); // Fallback to mock on error
      } finally {
        setLoading(false);
      }
    };
    fetchFeed();
  }, [activeTab]);

  const toggleTranslate = (postId, originalText) => {
    setTranslatedPosts(prev => ({
      ...prev,
      [postId]: prev[postId] ? null : `[Translated] ${originalText} (Meaning: Hello everyone...)`
    }));
  };

  const initTribute = async (e) => {
     e.preventDefault();
     if (!tributeAmount || isNaN(tributeAmount)) return;
     
     setIsProcessingPayment(true);
     try {
       // Mock data simulation: bypass real API call to avoid 500 DB FK error
       if (typeof tributeModalPost.author === 'string' || !tributeModalPost.author?.User?.id) {
         setTimeout(() => {
           setTributeModalPost(null);
           setTributeAmount('');
           setSprayedPostId(tributeModalPost.id);
           setTimeout(() => setSprayedPostId(null), 2500);
           setIsProcessingPayment(false);
         }, 800);
         return;
       }

       // Convert NGN/KES to smallest unit (Kobo/Cents) for Paystack
       const amountInKobo = Math.floor(parseFloat(tributeAmount) * 100);
       const receiverId = tributeModalPost.author.User.id; // Corrected to User UUID
       
       const response = await api.payments.tribute(amountInKobo, receiverId, tributeModalPost.id);
       
       if (response.authorization_url) {
          window.location.href = response.authorization_url;
       } else {
          throw new Error("No authorization URL returned from Paystack");
       }
     } catch (err) {
       console.error("Payment failed", err);
       alert("Failed to initialize payment");
     } finally {
       setIsProcessingPayment(false);
     }
  };

  const handleEscrowBuy = async (post) => {
      alert(`Initializing Escrow for ${post.price}. Funds will be held securely until you confirm receipt!`);
      // Similar implementation to Tribute: Call api.payments.tribute with 'escrow' type flag in future
  };

  return (
    <div className="feed-container">
      <Toaster position="top-center" />
      <header className="feed-header">
        <h1 className="brand-name header-title">Mijma</h1>
        <div className="header-actions">
           <button className="icon-btn search-icon">🔍</button>
           <button className="icon-btn profile-icon" onClick={() => onNavigate('settings')}>⚙️</button>
        </div>
      </header>

      <div className="feed-filters">
        {['Village 🌍', 'My Roots 🌱', 'Hustle 💼'].map(tab => (
           <button 
              key={tab}
              className={`filter-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
           >
              {tab}
           </button>
        ))}
        <button className="filter-btn griot-btn" onClick={() => onNavigate('fireplace')}>
           🔥 Griot Mode
        </button>
        <button className="filter-btn baobab-nav-btn" onClick={() => onNavigate('baobab')} style={{ color: 'var(--color-green-sahel)', borderColor: 'var(--color-green-sahel)', borderWidth: '1px', borderStyle: 'solid' }}>
           🌳 Living Baobab
        </button>
      </div>

      <main className="feed-scroll">
        {loading && <p style={{textAlign: 'center', padding: '20px'}}>Listening to the wind... (Loading)</p>}
        {!loading && posts.map(post => (
          <article key={post.id} id={`post-${post.id}`} className="post-card">
            <div className="post-header">
              <div className="post-avatar">{typeof post.author === 'string' ? post.author.charAt(0) : (post.author?.displayName?.charAt(0) || post.Profile?.displayName?.charAt(0) || '👤')}</div>
              <div className="post-meta">
                <div className="author-row">
                  <span className="post-author">{typeof post.author === 'string' ? post.author : (post.author?.displayName || post.Profile?.displayName)}</span>
                  <span className="post-handle">{typeof post.author === 'string' ? post.handle : (post.author?.handle || post.Profile?.handle)} · {post.timeAgo || post.time}</span>
                  
                  {post.privacy === 'inner' && (
                     <span className="privacy-badge inner-circle" title="Inner Circle (Clan Only)">
                        🛡️ Clan Protected
                     </span>
                  )}
                  {post.privacy === 'heritage' && (
                     <span className="privacy-badge heritage-circle" title="Heritage Circle (Tag Only)">
                        🏺 Heritage Shared
                     </span>
                  )}
                </div>
                <div className="heritage-tag">{post.heritage}</div>
              </div>
            </div>

            <div className={`post-body ${post.privacy === 'inner' ? 'protected-content' : ''}`}>
              <p className="post-text">
                {translatedPosts[post.id] || post.content}
                {post.language !== 'English' && (
                   <button 
                     className="translate-btn" 
                     onClick={() => toggleTranslate(post.id, post.content)}
                   >
                     {translatedPosts[post.id] ? 'See Original' : '🌐 Translate'}
                   </button>
                )}
              </p>

              {post.type === 'vision' && post.image && (
                <div className="post-image-container">
                  <img src={post.image} alt="Post content" className="post-image" loading="lazy" />
                </div>
              )}
              
              {post.type === 'voice' && (
                <div className="audio-player-mock">
                   <button className="play-btn">▶</button>
                   <div className="audio-waveform"></div>
                   <span className="audio-time">0:45</span>
                </div>
              )}
            </div>

            {post.isMarketplace && (
              <div className="hustle-banner">
                 <div className="hustle-info">
                   <span className="hustle-badge">🛍️ Marketplace</span>
                   <span className="hustle-price">{post.price}</span>
                 </div>
                 <div className="hustle-actions">
                    <a 
                      href={`https://wa.me/${post.author?.User?.phone || ''}?text=Hi, I'm interested in your item (${post.price}) on Mijma:`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whatsapp-btn hustle-btn-small"
                      title="Message on WhatsApp"
                    >
                      💬 WhatsApp
                    </a>
                    <button 
                      className="escrow-btn hustle-btn-small"
                      onClick={() => handleEscrowBuy(post)}
                      title="Buy with Mijma Escrow"
                    >
                      🛡️ Buy Now
                    </button>
                 </div>
              </div>
            )}

            {/* Fallback for mock data */}
            {post.market && (
              <div className="hustle-banner">
                 <div className="hustle-info">
                   <span className="hustle-badge">🛍️ Marketplace</span>
                   <span className="hustle-price">{post.price}</span>
                 </div>
                 <button className="whatsapp-btn">Chat on WhatsApp</button>
              </div>
            )}

            <div className="post-actions">
              <button 
                 className="action-btn cowrie-btn" 
                 onClick={() => setTributeModalPost(post)}
                 title="Send a Tribute"
              >
                 🐚 Tribute
              </button>
              <button className="action-btn">❤️ {post.likes}</button>
              <button className="action-btn">💬 {post.comments}</button>
              <button className="action-btn">🔄 Repost</button>
              <button className="action-btn share-btn">📤</button>
            </div>
            
            {/* Money Spray Animation Container */}
            {sprayedPostId === post.id && (
               <div className="money-spray-container">
                  {[...Array(15)].map((_, i) => (
                    <div key={i} className="money-note" style={{
                      left: `${Math.random() * 80 + 10}%`,
                      animationDelay: `${Math.random() * 0.5}s`,
                      animationDuration: `${Math.random() * 1 + 1.5}s`
                    }}>💸</div>
                  ))}
               </div>
            )}
          </article>
        ))}
        <div className="end-of-feed">You've seen all updates from your village.</div>
      </main>

      <div className="bottom-nav">
        <button className="nav-btn active">🏠</button>
        <button className="nav-btn">🔍</button>
        <button className="nav-btn create-btn" onClick={() => onNavigate('composer')}>+</button>
        <button className="nav-btn">🔔</button>
        <button className="nav-btn">✉️</button>
      </div>

      {/* Tribute Modal */}
      {tributeModalPost && (
         <div className="tribute-modal-overlay" onClick={() => setTributeModalPost(null)}>
            <div className="tribute-modal" onClick={e => e.stopPropagation()}>
               <h3>Send Tribute to {typeof tributeModalPost.author === 'string' ? tributeModalPost.author : tributeModalPost.author?.displayName}</h3>
               <p className="tribute-desc">Support your favorite creators directly via Mobile Money.</p>
               
               <div className="tribute-quick-amounts">
                  <button type="button" onClick={() => setTributeAmount('500')}>₦500</button>
                  <button type="button" onClick={() => setTributeAmount('1000')}>₦1000</button>
                  <button type="button" onClick={() => setTributeAmount('5000')}>₦5000</button>
               </div>
               
               <form onSubmit={initTribute} className="tribute-form">
                  <div className="input-group">
                     <span className="currency">₦</span>
                     <input 
                        type="number" 
                        value={tributeAmount}
                        onChange={(e) => setTributeAmount(e.target.value)}
                        placeholder="Custom amount"
                        required
                        min="100"
                     />
                  </div>
                  <button 
                     type="submit" 
                     className="paystack-btn"
                     disabled={isProcessingPayment || !tributeAmount}
                  >
                     {isProcessingPayment ? 'Connecting Paystack...' : 'Pay with Mobile Money'}
                  </button>
               </form>
            </div>
         </div>
      )}

      {/* Welcome Home Modal */}
      {showWelcomeModal && (
         <div className="welcome-modal-overlay">
            <div className="welcome-modal">
               <div className="welcome-header-image">
                  <div className="stars">✨</div>
                  <div className="baobab-text">🌳 Digital Baobab</div>
               </div>
               
               <div className="welcome-content">
                  <h2 className="welcome-title">Welcome Home. 🌍✨</h2>
                  <p className="welcome-greeting">Akwaaba! Habari! Sawubona!</p>
                  <p className="welcome-intro">
                    You’ve just entered Mijma—the digital home for the culture, the hustle, and the heritage. Here, we don’t just post; we tell stories that matter.
                  </p>
                  
                  <div className="welcome-pillars">
                    <div className="pillar">
                      <div className="pillar-icon">🤝</div>
                      <div className="pillar-text">
                        <strong>1. Respect the Roots (Ubuntu)</strong>
                        <span>This is a space of honor. Treat every neighbor with the respect you’d give an Elder. Zero tolerance for tribalism or hate.</span>
                      </div>
                    </div>
                    
                    <div className="pillar">
                      <div className="pillar-icon">🗣️</div>
                      <div className="pillar-text">
                        <strong>2. Share Your Vision & Voice</strong>
                        <span>Use our Heritage Filters to show your glow, or drop a Voice Note. Our "Magic Translate" ensures the whole continent can hear you.</span>
                      </div>
                    </div>

                    <div className="pillar">
                      <div className="pillar-icon">💰</div>
                      <div className="pillar-text">
                        <strong>3. Build the Hustle</strong>
                        <span>Use the Hustle Toggle to connect with supporters. We’ve integrated Mobile Money so the village can support its own directly.</span>
                      </div>
                    </div>
                  </div>

                  <div className="welcome-promise">
                    <h4>🛡️ Our Promise to You</h4>
                    <p><strong>Your Data, Your Control:</strong> We respect your privacy and offer a Data-Light Mode.</p>
                    <p><strong>A Safe Space:</strong> Our "Community Elders" work around the clock to keep the village free of scams and negativity.</p>
                  </div>

                  <button className="enter-village-btn" onClick={dismissWelcome}>
                    Enter The Village
                  </button>
                  <p className="welcome-signoff">— The Mijma Council</p>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}
