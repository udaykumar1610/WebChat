// const { User, Message } = require("../models");

// const socketHandler = (io) => {
//   io.on("connection", (socket) => {
//     console.log("User Connected:", socket.id);

//     socket.on("setUser", async (userId) => {
//       socket.userId = userId;
//       await User.update({ status: "online" }, { where: { id: userId } });
//       io.emit("userStatusUpdate", { userId, status: "online" });
//     });

//     socket.on("joinConversation", (conversationId) => {
//       socket.join(conversationId);
//     });

//     socket.on("sendMessage", async (data) => {
//       const { conversation_id, sender_id, receiver_id, message } = data;
//       const newMessage = await Message.create({ conversation_id, sender_id, receiver_id, message });
//       io.to(conversation_id).emit("newMessage", newMessage);
//     });

//     socket.on("typing", ({ conversation_id, sender_id }) => {
//       socket.to(conversation_id).emit("userTyping", { sender_id });
//     });

//     socket.on("stopTyping", ({ conversation_id, sender_id }) => {
//       socket.to(conversation_id).emit("userStopTyping", { sender_id });
//     });

//     socket.on("disconnect", async () => {
//       if (socket.userId) {
//         await User.update(
//           { status: "offline", lastSeen: new Date() },
//           { where: { id: socket.userId } }
//         );
//         io.emit("userStatusUpdate", { userId: socket.userId, status: "offline" });
//       }
//       console.log("User disconnected:", socket.id);
//     });
//   });
// };

// module.exports = socketHandler;





const { User, Message } = require("../models");

const socketHandler = (io) => {
  io.on("connection", (socket) => {
    console.log("User Connected:", socket.id);

    socket.on("setUser", async (userId) => {
      socket.userId = userId;
      await User.update({ status: "online" }, { where: { id: userId } });
      io.emit("userStatusUpdate", { userId, status: "online" }); // ✅ keep this name
    });

    socket.on("joinConversation", (conversationId) => {
      socket.join(String(conversationId)); // stringify room id for safety
    });

    socket.on("sendMessage", async (data) => {
      const { conversation_id, sender_id, receiver_id, message } = data;
      const newMessage = await Message.create({ conversation_id, sender_id, receiver_id, message });
      io.to(String(conversation_id)).emit("newMessage", newMessage);
    });

    socket.on("typing", ({ conversation_id, sender_id }) => {
      io.to(String(conversation_id)).emit("userTyping", { conversation_id, sender_id }); // ✅ include conversation_id
    });

    socket.on("stopTyping", ({ conversation_id, sender_id }) => {
      io.to(String(conversation_id)).emit("userStopTyping", { conversation_id, sender_id }); // ✅ include conversation_id
    });

    socket.on("disconnect", async () => {
      if (socket.userId) {
        await User.update(
          { status: "offline", lastSeen: new Date() },
          { where: { id: socket.userId } }
        );
        io.emit("userStatusUpdate", { userId: socket.userId, status: "offline" }); // ✅ same name
      }
      console.log("User disconnected:", socket.id);
    });
  });
};

module.exports = socketHandler;





