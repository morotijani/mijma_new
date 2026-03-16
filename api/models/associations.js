import { sequelize } from './index.js';
import User from './User.js';
import Profile from './Profile.js';
import Post from './Post.js';
import { HeritageTag, ProfileHeritageTags } from './HeritageTag.js';
import Wallet from './Wallet.js';
import Transaction from './Transaction.js';
import Clan from './Clan.js';
import ClanMember from './ClanMember.js';
import VouchRequest from './VouchRequest.js';

// Setup Associations
// Graph Database Logic (Self-Referencing Adjacency List for the Baobab Tree)
User.hasMany(User, { as: 'Children', foreignKey: 'lineageParentId' });
User.belongsTo(User, { as: 'Parent', foreignKey: 'lineageParentId' });
User.hasOne(Profile, { foreignKey: 'userId', onDelete: 'CASCADE' });
Profile.belongsTo(User, { foreignKey: 'userId' });

Profile.hasMany(Post, { foreignKey: 'authorId', onDelete: 'CASCADE' });
Post.belongsTo(Profile, { as: 'author', foreignKey: 'authorId' });

Profile.belongsToMany(HeritageTag, { through: ProfileHeritageTags });
HeritageTag.belongsToMany(Profile, { through: ProfileHeritageTags });

// Paystack Module Associations
User.hasOne(Wallet, { foreignKey: 'userId', onDelete: 'CASCADE' });
Wallet.belongsTo(User, { foreignKey: 'userId' });

Transaction.belongsTo(User, { as: 'sender', foreignKey: 'senderId' });
Transaction.belongsTo(User, { as: 'receiver', foreignKey: 'receiverId' });
Transaction.belongsTo(Post, { foreignKey: 'postId' });

// Phase 11: Clan Privacy & Governance
Clan.belongsToMany(User, { through: ClanMember, as: 'Members', foreignKey: 'clanId' });
User.belongsToMany(Clan, { through: ClanMember, as: 'Clans', foreignKey: 'userId' });

Clan.hasMany(ClanMember);
ClanMember.belongsTo(Clan);
User.hasMany(ClanMember);
ClanMember.belongsTo(User);

// Vouching System
VouchRequest.belongsTo(User, { as: 'Requester', foreignKey: 'requesterId' });
VouchRequest.belongsTo(Clan, { foreignKey: 'clanId' });
VouchRequest.belongsToMany(User, { through: 'VouchApprovals', as: 'Approvers' });

const syncModels = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('Database synced successfully');
  } catch (err) {
    console.error('Failed to sync database:', err);
  }
}

export { User, Profile, Post, HeritageTag, ProfileHeritageTags, Wallet, Transaction, Clan, ClanMember, VouchRequest, syncModels };
