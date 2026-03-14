import { DataTypes } from 'sequelize';
import { sequelize } from './index.js';
import User from './User.js';

const Profile = sequelize.define('Profile', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  displayName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  handle: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  bio: {
    type: DataTypes.STRING(160),
    allowNull: true,
  },
  avatarUrl: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  frameId: {
    type: DataTypes.STRING, // e.g., 'zulu', 'sahel', 'kente'
    defaultValue: 'none',
  },
  isElder: {
    type: DataTypes.BOOLEAN,
    defaultValue: false, // Verification for recognized cultural keepers
  }
}, {
  timestamps: true,
});

export default Profile;
