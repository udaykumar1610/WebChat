const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const sequelize = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const conversationRoutes = require("./routes/conversationRoutes");
const messageRoutes = require("./routes/messagesRoutes");
const socketHandler = require("./socket/socketHandler");
const morgan = require("morgan");
const path=require('path');
const http = require("http");
const socketIo = require("socket.io");
require("./models/userModel");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/uploads",express.static(path.join(__dirname,"uploads")));

app.get("/api", (req, res) => {
  res.send("hello");
});



app.use("/api/auth", authRoutes);
app.use("/api/conversation", conversationRoutes);
app.use("/api/messages", messageRoutes);

const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});

socketHandler(io);

// Sync database
sequelize
  .sync({ alter: true })
  .then(() => console.log("✅ Tables synced"))
  .catch((err) => console.error("❌ Sync error:", err));

const port = process.env?.PORT || 5000;

server.listen(port, () => {
  console.log(`Server Runing on Port ${port}`);
});
