import express from 'express';
import { Clan, ClanMember, VouchRequest, User, Profile } from '../models/associations.js';

const router = express.Router();

// Middleware mock to get user id (matching other routes)
const authenticate = (req, res, next) => {
  const userId = req.headers['x-user-id'];
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });
  req.user = { id: userId };
  next();
};

// Get the user's active clans
router.get('/my-clans', authenticate, async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      include: [{
         model: Clan,
         as: 'Clans',
         through: { attributes: ['role', 'isVerified', 'isLegacyHeir', 'isMuted'] }
      }]
    });
    
    // For MVP, if they have no clans, we'll return an empty array
    // Eventually, we might return suggested clans based on heritage tag
    res.json(user.Clans || []);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch clans' });
  }
});

// Create a new Clan (The creator becomes the Patriarch/Matriarch)
router.post('/create', authenticate, async (req, res) => {
  try {
    const { name, origin, heritageTag, description, genderRole } = req.body;
    
    // genderRole comes from frontend selection: 'patriarch' or 'matriarch'
    const role = genderRole || 'patriarch'; 

    const newClan = await Clan.create({
      name, origin, heritageTag, description
    });

    // Creator is automatically verified and becomes admin
    await ClanMember.create({
      ClanId: newClan.id,
      UserId: req.user.id,
      role: role,
      isVerified: true
    });

    res.status(201).json(newClan);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: 'Failed to create clan' });
  }
});

// Vouching System: Request to join a clan
router.post('/:clanId/request-join', authenticate, async (req, res) => {
  try {
    const clanId = req.params.clanId;
    
    // Check if clan exists
    const clan = await Clan.findByPk(clanId);
    if (!clan) return res.status(404).json({ error: 'Clan not found' });

    // Ensure member isn't already in it
    const existing = await ClanMember.findOne({ where: { ClanId: clanId, UserId: req.user.id }});
    if (existing) return res.status(400).json({ error: 'Already in clan' });

    const request = await VouchRequest.create({
      requesterId: req.user.id,
      clanId: clanId,
      status: 'pending',
      approvalCount: 0
    });

    res.status(201).json({ message: 'Request sent to elders', request });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to request join' });
  }
});

// Vouching System: Approve a request
router.post('/vouch/:requestId', authenticate, async (req, res) => {
  try {
    const requestId = req.params.requestId;
    const request = await VouchRequest.findByPk(requestId);
    if (!request) return res.status(404).json({ error: 'Request not found' });

    // Verify the person approving is actually a verified member of that clan
    const approverMembership = await ClanMember.findOne({
       where: { ClanId: request.clanId, UserId: req.user.id, isVerified: true }
    });
    
    if (!approverMembership) {
      return res.status(403).json({ error: 'You must be a verified member to vouch' });
    }

    // Update count (In real app, track *who* voted to prevent double voting)
    request.approvalCount += 1;
    
    if (request.approvalCount >= 2) {
       request.status = 'approved';
       
       // Add them to the clan
       await ClanMember.create({
         ClanId: request.clanId,
         UserId: request.requesterId,
         role: 'kin', // Start as viewer
         isVerified: true
       });
    }

    await request.save();
    res.json({ message: 'Vouched successfully', status: request.status });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to vouch' });
  }
});

// Admin Tool: Mute Kin
router.patch('/:clanId/members/:memberId/mute', authenticate, async (req, res) => {
   try {
     const { clanId, memberId } = req.params;
     const { isMuted } = req.body;

     // Ensure requester is an Admin
     const adminCheck = await ClanMember.findOne({
        where: { ClanId: clanId, UserId: req.user.id, role: ['patriarch', 'matriarch'] }
     });
     if (!adminCheck) return res.status(403).json({ error: 'Only elders can mute kin' });

     const targetMembership = await ClanMember.findOne({
        where: { ClanId: clanId, UserId: memberId }
     });
     if (!targetMembership) return res.status(404).json({ error: 'Member not found' });

     targetMembership.isMuted = isMuted;
     await targetMembership.save();

     res.json({ message: isMuted ? 'Kin muted in the dispute room' : 'Kin unmuted', member: targetMembership });
   } catch (error) {
     res.status(500).json({ error: 'Failed to update member status' });
   }
});

// The Ancestral Lock: Designate a Legacy Heir
router.post('/:clanId/legacy/designate-heir', authenticate, async (req, res) => {
   try {
     const { clanId } = req.params;
     const { heirId } = req.body; // UserId of the heir

     // Make sure both the current user and heir are in the clan
     const [myMembership, heirMembership] = await Promise.all([
        ClanMember.findOne({ where: { ClanId: clanId, UserId: req.user.id, isVerified: true } }),
        ClanMember.findOne({ where: { ClanId: clanId, UserId: heirId, isVerified: true } })
     ]);

     if (!myMembership || !heirMembership) {
        return res.status(403).json({ error: 'Both you and the heir must be verified clan members' });
     }

     // Mark the heir
     heirMembership.isLegacyHeir = true;
     await heirMembership.save();

     res.json({ message: 'Legacy Heir designated. Your history is protected.' });
   } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Failed to designate heir' });
   }
});

// The Ancestral Lock: Memorialize an Account (Triggered by Heir or Admin)
router.post('/:clanId/legacy/memorialize', authenticate, async (req, res) => {
   try {
     const { clanId } = req.params;
     const { deceasedUserId } = req.body;

     // Ensure requester is an Admin or the designated Legacy Heir
     const requesterMembership = await ClanMember.findOne({
        where: { ClanId: clanId, UserId: req.user.id }
     });
     
     if (!requesterMembership || (!['patriarch', 'matriarch'].includes(requesterMembership.role) && !requesterMembership.isLegacyHeir)) {
        return res.status(403).json({ error: 'Only elders or designated heirs can memorialize an account' });
     }

     // Find the deceased user and lock the account
     const deceasedUser = await User.findByPk(deceasedUserId);
     if (!deceasedUser) return res.status(404).json({ error: 'User not found' });

     deceasedUser.isLegacyNode = true;
     // Note: In a full production app, we would scramble the password and destroy active sessions here
     await deceasedUser.save();

     res.json({ message: 'The elder has joined the ancestors. Account memorialized into a Legacy Node forever.' });
   } catch (error) {
     console.error(error);
     res.status(500).json({ error: 'Failed to memorialize account' });
   }
});

export default router;
