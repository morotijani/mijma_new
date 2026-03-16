import { DataTypes } from 'sequelize';
import { sequelize } from './index.js';

const ClanMember = sequelize.define('ClanMember', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  // The Gatekeeper System roles
  role: {
    type: DataTypes.ENUM('patriarch', 'matriarch', 'chronicler', 'kin'),
    defaultValue: 'kin',
    allowNull: false,
  },
  // Bloodline verification status
  isVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false, // Requires vouching
  },
  // The Ancestral Lock - designating the heir
  isLegacyHeir: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  // The Dispute Room - muting kin without breaking the tree
  isMuted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  }
}, {
  timestamps: true,
});

export default ClanMember;
