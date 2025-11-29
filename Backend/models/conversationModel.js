const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Conversation = sequelize.define('Conversation', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  user1_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  user2_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'conversations',
  timestamps: true,
  indexes: [
    {
      name: 'unique_users',
      unique: true,
      fields: ['user1_id', 'user2_id']
    }
  ]
});

module.exports = Conversation;





