import { DataTypes } from 'sequelize';
import { sequelize } from './index.js';
import Profile from './Profile.js';

const HeritageTag = sequelize.define('HeritageTag', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true, // e.g., 'Yoruba', 'Zulu'
  },
  region: {
    type: DataTypes.STRING, // e.g., 'West Africa'
  }
}, {
  timestamps: false,
});

const ProfileHeritageTags = sequelize.define('ProfileHeritageTags', {}, { timestamps: false });

export { HeritageTag, ProfileHeritageTags };
