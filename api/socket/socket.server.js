import { Server } from "socket.io";

let io;

const connectedUsers = new Map();

export const initializeSocket = (httpServer) => {
  // CORS налаштування для Socket.io в production на Render
  const allowedOrigins = process.env.NODE_ENV === "production"
    ? [
        "https://loveloom.onrender.com",
        process.env.CLIENT_URL,
      ].filter(Boolean)
    : process.env.CLIENT_URL;

  io = new Server(httpServer, {
    cors: {
      origin: allowedOrigins,
      credentials: true,
    },
  });

  io.use((socket, next) => {
    const userId = socket.handshake.auth.userId;
    if (!userId) return next(new Error("Invalid user ID"));

    socket.userId = userId;
    next();
  });

  io.on("connection", (socket) => {
    connectedUsers.set(socket.userId, socket.id);

    socket.on("disconnect", () => {
      connectedUsers.delete(socket.userId);
    });
  });
};

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io not initialized!");
  }
  return io;
};

export const getConnectedUsers = () => connectedUsers;
