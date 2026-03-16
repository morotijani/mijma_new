import { DataTypes } from 'sequelize';
import { sequelize } from './index.js';

const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  phone: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: true,
  },
  socialId: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: true,
  },
  authProvider: {
    type: DataTypes.ENUM('phone', 'google', 'facebook'),
    allowNull: false,
    defaultValue: 'phone',
  },
  primaryLanguage: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  region: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  // Graph Database Logic (Recursive CTE / Adjacency List pattern)
  lineageParentId: {
    type: DataTypes.UUID,
    allowNull: true, // Null means they are a Root node
  },
  // The Ancestral Lock (Memorialization)
  isLegacyNode: {
    type: DataTypes.BOOLEAN,
    defaultValue: false, // True when user passes away and account is locked
  }
}, {
  timestamps: true,
});

export default User;
