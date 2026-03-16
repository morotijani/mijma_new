import { DataTypes } from 'sequelize';
import { sequelize } from './index.js';

// This model allows for the 'Vouching' system
// Two existing Verified Clan Members must approve a pending request to join
const VouchRequest = sequelize.define('VouchRequest', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected'),
    defaultValue: 'pending',
  },
  // We will track the count of approvals. Once it hits 2, member is verified.
  approvalCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  }
}, {
  timestamps: true,
});

export default VouchRequest;
