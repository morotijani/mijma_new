import { DataTypes } from 'sequelize';
import { sequelize } from './index.js';
import Profile from './Profile.js';

const Post = sequelize.define('Post', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  type: {
    type: DataTypes.ENUM('text', 'vision', 'voice'),
    allowNull: false,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: true, // Audio/Photo posts might only have media
  },
  mediaUrl: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  originalLanguage: {
    type: DataTypes.STRING,
    defaultValue: 'English',
  },
  isMarketplace: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  price: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  privacy: {
    type: DataTypes.ENUM('village', 'heritage', 'inner'),
    defaultValue: 'village',
  },
  isSacred: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  }
}, {
  timestamps: true,
});

export default Post;
