import React, { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import LoginScreen from './components/LoginScreen';
import ChatRoom from './components/ChatRoom';

function App() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [username, setUsername] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [socket]);

  const handleJoin = (user: string) => {
    const newSocket = io('http://localhost:3001');
    setSocket(newSocket);
    setUsername(user);
    setIsLoggedIn(true);
  };

  const handleLeave = () => {
    if (socket) {
      socket.disconnect();
      setSocket(null);
    }
    setUsername('');
    setIsLoggedIn(false);
  };

  if (!isLoggedIn || !socket) {
    return <LoginScreen onJoin={handleJoin} />;
  }

  return <ChatRoom socket={socket} username={username} onLeave={handleLeave} />;
}

export default App;