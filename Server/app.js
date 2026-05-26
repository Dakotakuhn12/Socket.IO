/*
Socket.IO is an open-source JavaScript library that enables real-time, bidirectional, and event-based communication between a client (usually a browser) and a server. 
It is commonly used for features like instant messaging, live sports updates, and collaborative editing
*/

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*", // allows all origins
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
  socket.emit("message", "Welcome to the chat room!");

  socket.on("message", (msg) => {
    console.log("Message received:", msg);
    io.emit("message", msg); // broadcast to all connected clients
  });

  socket.on("disconnect", () => {
    console.log("User disconnected", socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});
