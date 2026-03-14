import { sequelize } from './index.js';
import User from './User.js';
import Profile from './Profile.js';
import Post from './Post.js';
import { HeritageTag, ProfileHeritageTags } from './HeritageTag.js';

// Setup Associations
User.hasOne(Profile, { foreignKey: 'userId', onDelete: 'CASCADE' });
Profile.belongsTo(User, { foreignKey: 'userId' });

Profile.hasMany(Post, { foreignKey: 'authorId', onDelete: 'CASCADE' });
Post.belongsTo(Profile, { as: 'author', foreignKey: 'authorId' });

Profile.belongsToMany(HeritageTag, { through: ProfileHeritageTags });
HeritageTag.belongsToMany(Profile, { through: ProfileHeritageTags });

const syncModels = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('Database synced successfully');
  } catch (err) {
    console.error('Failed to sync database:', err);
  }
}

export { User, Profile, Post, HeritageTag, ProfileHeritageTags, syncModels };
