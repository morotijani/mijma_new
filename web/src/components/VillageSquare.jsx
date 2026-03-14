import { useState, useEffect } from 'react';
import './VillageSquare.css';
import { api } from '../apiClient';

const MOCK_POSTS = [
  {
    id: 1,
    author: 'Kofi Mensah',
    handle: '@koficreates',
    avatar: 'K',
    heritage: 'Akan | Accra',
    type: 'vision', // photo/video
    content: 'Just finished the new kente patterns for the upcoming collection! 🇬🇭✨',
    image: 'https://images.unsplash.com/photo-1543854589-9b9089ac1203?auto=format&fit=crop&q=80&w=800',
    market: true,
    price: '₵450',
    likes: 124,
    comments: 12,
    time: '2h',
    language: 'English'
  },
  {
    id: 2,
    author: 'Amara Adebayo',
    handle: '@amara_tech',
    avatar: 'A',
    heritage: 'Yoruba | Lagos',
    type: 'voice', // text/audio
    content: 'Bawo ni gbogbo eniyan? The tech ecosystem in Yaba is moving incredibly fast right now. We are building the future.',
    market: false,
    likes: 342,
    comments: 56,
    time: '4h',
    language: 'Yoruba'
  },
  {
    id: 3,
    author: 'Zola Ndlovu',
    handle: '@zolaphoto',
    avatar: 'Z',
    heritage: 'Zulu | Joburg',
    type: 'vision',
    content: 'Sunset over the mother city. No filters needed for this golden hour. #mzansi',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=800',
    market: false,
    likes: 890,
    comments: 43,
    time: '5h',
    language: 'English'
  }
];

export default function VillageSquare({ onNavigate }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [translatedPosts, setTranslatedPosts] = useState({});

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        const data = await api.posts.getFeed();
        if (data.posts && data.posts.length > 0) {
           setPosts(data.posts);
        } else {
           setPosts(MOCK_POSTS); // Fallback to mock if db is empty
        }
      } catch (err) {
        console.error('Failed to fetch feed:', err);
        setPosts(MOCK_POSTS); // Fallback to mock on error
      } finally {
        setLoading(false);
      }
    };
    fetchFeed();
  }, []);

  const toggleTranslate = (postId, originalText) => {
    setTranslatedPosts(prev => ({
      ...prev,
      [postId]: prev[postId] ? null : `[Translated] ${originalText} (Meaning: Hello everyone...)`
    }));
  };

  return (
    <div className="feed-container">
      <header className="feed-header">
        <h1 className="brand-name header-title">Mijma</h1>
        <div className="header-actions">
           <button className="icon-btn search-icon">🔍</button>
           <button className="icon-btn profile-icon" onClick={() => onNavigate('settings')}>⚙️</button>
        </div>
      </header>

      <div className="feed-filters">
        <button className="filter-btn active">Village 🌍</button>
        <button className="filter-btn">My Roots 🌱</button>
        <button className="filter-btn">Hustle 💼</button>
      </div>

      <main className="feed-scroll">
        {loading && <p style={{textAlign: 'center', padding: '20px'}}>Listening to the wind... (Loading)</p>}
        {!loading && posts.map(post => (
          <article key={post.id} className="post-card">
            <div className="post-header">
              <div className="post-avatar">{post.author?.charAt ? post.author.charAt(0) : (post.Profile?.displayName?.charAt(0) || '👤')}</div>
              <div className="post-meta">
                <div className="author-row">
                  <span className="post-author">{post.author || post.Profile?.displayName}</span>
                  <span className="post-handle">{post.handle} · {post.time}</span>
                </div>
                <div className="heritage-tag">{post.heritage}</div>
              </div>
            </div>

            <div className="post-body">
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
              <button className="action-btn">❤️ {post.likes}</button>
              <button className="action-btn">💬 {post.comments}</button>
              <button className="action-btn">🔄 Repost</button>
              <button className="action-btn share-btn">📤</button>
            </div>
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
    </div>
  );
}
