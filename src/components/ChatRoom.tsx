import React, { useState, useEffect, useRef } from 'react';
import { Send, Users, LogOut } from 'lucide-react';
import { Socket } from 'socket.io-client';

interface Message {
  id: number;
  username: string;
  message: string;
  timestamp: Date;
  userId: string;
  type?: 'message' | 'system';
}

interface User {
  id: string;
  username: string;
  joinedAt: Date;
}

interface ChatRoomProps {
  socket: Socket;
  username: string;
  onLeave: () => void;
}

const ChatRoom: React.FC<ChatRoomProps> = ({ socket, username, onLeave }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [activeUsers, setActiveUsers] = useState<User[]>([]);
  const [typingUsers, setTypingUsers] = useState<Set<string>>(new Set());
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    // Socket event listeners
    socket.on('connect', () => {
      setIsConnected(true);
      socket.emit('user_join', { username });
    });

    socket.on('receive_message', (message: Message) => {
      setMessages(prev => [...prev, { ...message, timestamp: new Date(message.timestamp) }]);
    });

    socket.on('user_joined', (data) => {
      setMessages(prev => [...prev, {
        id: Date.now(),
        username: 'System',
        message: data.message,
        timestamp: new Date(data.timestamp),
        userId: 'system',
        type: 'system'
      }]);
    });

    socket.on('user_left', (data) => {
      setMessages(prev => [...prev, {
        id: Date.now(),
        username: 'System',
        message: data.message,
        timestamp: new Date(data.timestamp),
        userId: 'system',
        type: 'system'
      }]);
    });

    socket.on('users_update', (users: User[]) => {
      setActiveUsers(users);
    });

    socket.on('user_typing', (data) => {
      setTypingUsers(prev => new Set([...prev, data.username]));
    });

    socket.on('user_stop_typing', (data) => {
      setTypingUsers(prev => {
        const newSet = new Set(prev);
        const userToRemove = activeUsers.find(user => user.id === data.userId)?.username;
        if (userToRemove) {
          newSet.delete(userToRemove);
        }
        return newSet;
      });
    });

    return () => {
      socket.off('connect');
      socket.off('receive_message');
      socket.off('user_joined');
      socket.off('user_left');
      socket.off('users_update');
      socket.off('user_typing');
      socket.off('user_stop_typing');
    };
  }, [socket, username, activeUsers]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && isConnected) {
      socket.emit('send_message', { message: newMessage.trim() });
      setNewMessage('');
      socket.emit('typing_stop');
    }
  };

  const handleTyping = (value: string) => {
    setNewMessage(value);
    
    if (value.trim()) {
      socket.emit('typing_start');
      
      // Clear existing timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      
      // Set new timeout to stop typing indicator
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit('typing_stop');
      }, 1000);
    } else {
      socket.emit('typing_stop');
    }
  };

  const formatTime = (timestamp: Date) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getTypingText = () => {
    const typingArray = Array.from(typingUsers);
    if (typingArray.length === 0) return '';
    if (typingArray.length === 1) return `${typingArray[0]} is typing...`;
    if (typingArray.length === 2) return `${typingArray[0]} and ${typingArray[1]} are typing...`;
    return `${typingArray[0]} and ${typingArray.length - 1} others are typing...`;
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-800 via-blue-900 to-indigo-900 flex relative overflow-hidden">
      {/* Background Animation Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl animate-pulse-custom"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-pulse-custom" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative z-10">
        {/* Header */}
        <div className="glass border-b border-white/10 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 status-online rounded-full animate-pulse-custom"></div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Global Chat</h1>
              <span className="text-sm text-slate-300 bg-white/10 px-3 py-1 rounded-full">
                {activeUsers.length} online
              </span>
            </div>
            <button
              onClick={onLeave}
              className="flex items-center space-x-2 px-4 py-2 bg-red-500/20 text-red-300 rounded-xl hover:bg-red-500/30 transition-all duration-300 hover:scale-105"
            >
              <LogOut size={18} />
              <span>Leave</span>
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={`animate-fadeIn ${
                message.type === 'system'
                  ? 'flex justify-center'
                  : message.userId === socket.id
                  ? 'flex justify-end'
                  : 'flex justify-start'
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {message.type === 'system' ? (
                <div className="glass text-slate-300 text-sm py-3 px-6 rounded-full shadow-professional">
                  {message.message}
                </div>
              ) : (
                <div
                  className={`max-w-xs lg:max-w-md px-5 py-4 rounded-2xl message-bubble shadow-professional ${
                    message.userId === socket.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                      : 'glass text-white'
                  }`}
                >
                  {message.userId !== socket.id && (
                    <div className="text-xs text-slate-300 mb-2 font-medium">{message.username}</div>
                  )}
                  <div className="break-words text-base leading-relaxed">{message.message}</div>
                  <div className={`text-xs mt-1 ${
                    message.userId === socket.id ? 'text-blue-100' : 'text-slate-400'
                  }`}>
                    {formatTime(message.timestamp)}
                  </div>
                </div>
              )}
            </div>
          ))}
          
          {/* Typing Indicator */}
          {typingUsers.size > 0 && (
            <div className="flex justify-start animate-fadeIn">
              <div className="glass text-slate-300 text-sm py-3 px-5 rounded-2xl shadow-professional">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                  </div>
                  <span>{getTypingText()}</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="p-6 glass border-t border-white/10">
          <form onSubmit={handleSubmit} className="flex space-x-4">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => handleTyping(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-5 py-4 input-professional rounded-xl text-white placeholder-slate-400 focus:outline-none text-base"
              disabled={!isConnected}
            />
            <button
              type="submit"
              disabled={!newMessage.trim() || !isConnected}
              className="px-6 py-4 btn-primary text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed shadow-professional"
            >
              <Send size={22} />
            </button>
          </form>
        </div>
      </div>

      {/* Users Sidebar */}
      <div className="w-80 glass-strong border-l border-white/10 p-6 hidden lg:block relative z-10">
        <div className="flex items-center space-x-3 mb-8">
          <Users size={24} className="text-slate-300" />
          <h2 className="text-xl font-semibold text-white">Online ({activeUsers.length})</h2>
        </div>
        <div className="space-y-4">
          {activeUsers.map((user, index) => (
            <div
              key={user.id}
              className="flex items-center space-x-4 p-4 glass rounded-xl animate-slideIn shadow-professional hover:bg-white/10 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center shadow-professional">
                <span className="text-white font-bold text-base">
                  {user.username.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1">
                <div className="text-white font-semibold text-base">{user.username}</div>
                {user.username === username && (
                  <div className="text-xs text-slate-400 font-medium">You</div>
                )}
              </div>
              <div className="w-3 h-3 status-online rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatRoom;