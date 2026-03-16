import express from 'express';
import { Post, Profile, User, HeritageTag } from '../models/associations.js';

const router = express.Router();

// Middleware mock to get user id
const requireAuth = (req, res, next) => {
  const userId = req.headers['x-user-id'];
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });
  req.userId = userId;
  next();
};

// @route   POST /api/posts
// @desc    Create a new post
router.post('/', requireAuth, async (req, res) => {
  try {
    const { type, content, mediaUrl, isMarketplace, price, privacy, isSacred } = req.body;

    const profile = await Profile.findOne({ where: { userId: req.userId }});
    if (!profile) return res.status(400).json({ error: 'Profile setup required to post' });

    const user = await User.findByPk(req.userId);

    const newPost = await Post.create({
      authorId: profile.id,
      type,
      content,
      mediaUrl,
      isMarketplace: isMarketplace || false,
      price,
      originalLanguage: user.primaryLanguage || 'English',
      privacy: privacy || 'village',
      isSacred: isSacred || false
    });

    res.status(201).json(newPost);
  } catch (error) {
    console.error('Post Create Error:', error);
    res.status(500).json({ error: 'Failed to create post' });
  }
});

// @route   GET /api/posts/village-feed
// @desc    Get the feed prioritizing same language and heritage
router.get('/village-feed', requireAuth, async (req, res) => {
  try {
    const user = await User.findByPk(req.userId);
    const profile = await Profile.findOne({ 
      where: { userId: req.userId },
      include: [HeritageTag]
    });

    // 1. Get all recent posts
    let posts = await Post.findAll({
      include: [{
        model: Profile,
        as: 'author',
        include: [
          HeritageTag,
          {
            model: User,
            attributes: ['id', 'phone'] // Need id for Payments, phone for WhatsApp
          }
        ]
      }],
      order: [['createdAt', 'DESC']],
      limit: 50 // MVP limit
    });

    // 2. Simplistic MVP Algorithm:
    // Sort posts: Same Heritage > Same Region > Same Language > Everything else
    
    if (user && profile) {
      const userTagNames = profile.HeritageTags ? profile.HeritageTags.map(t => t.name) : [];
      const userLang = user.primaryLanguage;
      const userRegion = user.region;

      posts.sort((a, b) => {
        const authorA = a.author;
        const authorB = b.author;
        
        let scoreA = 0;
        let scoreB = 0;

        // Score A
        const tagsA = authorA.HeritageTags ? authorA.HeritageTags.map(t => t.name) : [];
        if (tagsA.some(t => userTagNames.includes(t))) scoreA += 10;
        // Same language bump
        if (a.originalLanguage === userLang) scoreA += 5;

        // Score B
        const tagsB = authorB.HeritageTags ? authorB.HeritageTags.map(t => t.name) : [];
        if (tagsB.some(t => userTagNames.includes(t))) scoreB += 10;
        // Same language bump
        if (b.originalLanguage === userLang) scoreB += 5;

        // Sort descending by score
        return scoreB - scoreA;
      });
    }

    res.json({ posts });
  } catch (error) {
    console.error('Feed Error:', error);
    res.status(500).json({ error: 'Failed to fetch village feed' });
  }
});

// @route   GET /api/posts/hustle
// @desc    Get the marketplace feed
router.get('/hustle', requireAuth, async (req, res) => {
  try {
    const posts = await Post.findAll({
      where: { isMarketplace: true },
      include: [{
        model: Profile,
        as: 'author',
        include: [
          HeritageTag,
          {
            model: User,
            attributes: ['id', 'phone']
          }
        ]
      }],
      order: [['createdAt', 'DESC']],
      limit: 50
    });

    res.json({ posts });
  } catch (error) {
    console.error('Hustle Feed Error:', error);
    res.status(500).json({ error: 'Failed to fetch hustle feed' });
  }
});

export default router;
