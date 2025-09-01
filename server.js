import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Store active users
const activeUsers = new Map();

io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // Handle user joining
  socket.on('user_join', (userData) => {
    activeUsers.set(socket.id, {
      id: socket.id,
      username: userData.username,
      joinedAt: new Date()
    });

    // Broadcast to all clients
    socket.broadcast.emit('user_joined', {
      username: userData.username,
      message: `${userData.username} joined the chat`,
      timestamp: new Date()
    });

    // Send current active users to the new user
    socket.emit('active_users', Array.from(activeUsers.values()));
    
    // Broadcast updated user list to all clients
    io.emit('users_update', Array.from(activeUsers.values()));
  });

  // Handle new messages
  socket.on('send_message', (messageData) => {
    const user = activeUsers.get(socket.id);
    if (user) {
      const message = {
        id: Date.now(),
        username: user.username,
        message: messageData.message,
        timestamp: new Date(),
        userId: socket.id
      };

      // Broadcast message to all connected clients
      io.emit('receive_message', message);
    }
  });

  // Handle typing indicators
  socket.on('typing_start', () => {
    const user = activeUsers.get(socket.id);
    if (user) {
      socket.broadcast.emit('user_typing', {
        username: user.username,
        userId: socket.id
      });
    }
  });

  socket.on('typing_stop', () => {
    socket.broadcast.emit('user_stop_typing', {
      userId: socket.id
    });
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    const user = activeUsers.get(socket.id);
    if (user) {
      activeUsers.delete(socket.id);
      
      // Broadcast user left message
      socket.broadcast.emit('user_left', {
        username: user.username,
        message: `${user.username} left the chat`,
        timestamp: new Date()
      });

      // Broadcast updated user list
      io.emit('users_update', Array.from(activeUsers.values()));
    }
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});