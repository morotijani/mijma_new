import { DataTypes } from 'sequelize';
import { sequelize } from './index.js';

const Clan = sequelize.define('Clan', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true // A unified name for the lineage e.g., "The Adebayo Lineage"
  },
  origin: {
    type: DataTypes.STRING,
    allowNull: true,      // e.g., "Ogbomosho, Nigeria"
  },
  heritageTag: {
    type: DataTypes.STRING,
    allowNull: false,    // Broad classification for the 'Heritage Circle' e.g., "Yoruba"
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  isPrivate: {
    type: DataTypes.BOOLEAN,
    defaultValue: true, // "Private by default" policy
  }
}, {
  timestamps: true,
});

export default Clan;
