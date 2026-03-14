import express from 'express';
import { User, Profile, HeritageTag } from '../models/associations.js';

const router = express.Router();

// Middleware mock to get user id from token (skip JWT for MVP speed)
const requireAuth = (req, res, next) => {
  const userId = req.headers['x-user-id'];
  if (!userId) {
    return res.status(401).json({ error: 'Unauthorized. Missing x-user-id header' });
  }
  req.userId = userId;
  next();
};

// @route   POST /api/profiles
// @desc    Create or update user profile
router.post('/', requireAuth, async (req, res) => {
  try {
    const { displayName, handle, bio, avatarUrl, frameId, primaryLanguage, region, heritageTags } = req.body;

    // 1. Find or create profile
    let [profile, created] = await Profile.findOrCreate({
      where: { userId: req.userId },
      defaults: {
        displayName,
        handle,
        bio,
        avatarUrl,
        frameId
      }
    });

    if (!created) {
      // Update existing
      profile = await profile.update({ displayName, handle, bio, avatarUrl, frameId });
    }

    // 2. Update User language & region
    await User.update(
      { primaryLanguage, region },
      { where: { id: req.userId } }
    );

    // 3. Handle Heritage Tags (M:N)
    if (heritageTags && Array.isArray(heritageTags)) {
      const tagInstances = [];
      for (const tagName of heritageTags) {
        let [tag] = await HeritageTag.findOrCreate({
          where: { name: tagName },
          defaults: { region }
        });
        tagInstances.push(tag);
      }
      await profile.setHeritageTags(tagInstances);
    }

    // Return the updated profile with tags
    const updatedProfile = await Profile.findOne({
      where: { id: profile.id },
      include: [HeritageTag]
    });

    res.json(updatedProfile);
  } catch (error) {
    console.error('Profile Error:', error);
    res.status(500).json({ error: 'Failed to save profile' });
  }
});

// @route   GET /api/profiles/:handle
// @desc    Get user profile by handle
router.get('/:handle', async (req, res) => {
  try {
    const profile = await Profile.findOne({
      where: { handle: req.params.handle },
      include: [HeritageTag]
    });

    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.json(profile);
  } catch (error) {
    console.error('Profile Fetch Error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

export default router;
