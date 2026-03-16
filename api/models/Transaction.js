import { DataTypes } from 'sequelize';
import { sequelize } from './index.js';

const Transaction = sequelize.define('Transaction', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  reference: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  currency: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'NGN'
  },
  type: {
    type: DataTypes.ENUM('tribute', 'escrow_hold', 'escrow_release', 'withdrawal'),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('pending', 'success', 'failed', 'held'),
    allowNull: false,
    defaultValue: 'pending'
  },
  senderId: {
    type: DataTypes.UUID,
    allowNull: false
  },
  receiverId: {
    type: DataTypes.UUID,
    allowNull: false
  },
  postId: {
    type: DataTypes.UUID,
    allowNull: true // Only relevant if tied to a specific piece of content
  },
  provider: {
    type: DataTypes.STRING,
    defaultValue: 'paystack'
  }
});

export default Transaction;
