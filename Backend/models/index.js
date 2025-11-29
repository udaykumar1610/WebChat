const sequelize = require("../config/db");
const User = require("./userModel");
const Conversation = require("./conversationModel");
const Message = require("./MessageModel");

// Associations
Conversation.belongsTo(User, { as: "User1", foreignKey: "user1_id" });
Conversation.belongsTo(User, { as: "User2", foreignKey: "user2_id" });

Message.belongsTo(User, { as: "Sender", foreignKey: "sender_id" });
Message.belongsTo(User, { as: "Receiver", foreignKey: "receiver_id" });

Message.belongsTo(Conversation, { foreignKey: "conversation_id" });
Conversation.hasMany(Message, { foreignKey: "conversation_id" });

module.exports = {
  sequelize,
  User,
  Conversation,
  Message,
};
