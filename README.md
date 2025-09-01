# 🌐 Real-Time Chat Application

A professional, modern real-time chat application built with React, Node.js, Express, and Socket.IO. Features a beautiful dark theme with smooth animations and responsive design.

## ✨ Features

- **Real-time messaging** with Socket.IO
- **User authentication** with username entry
- **Professional dark theme** with glass-morphism effects
- **Smooth animations** for messages and interactions
- **Active users list** showing online participants
- **Typing indicators** to show when users are typing
- **Auto-scroll** to latest messages with fade-in effects
- **Responsive design** for desktop and mobile
- **System notifications** for user join/leave events

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express.js, Socket.IO
- **Build Tool**: Vite
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation & Running Locally

1. **Clone the repository**:
   ```bash
   git clone <https://github.com/Codenomic/Realtime-Chat-Application>
   cd realtime-chat-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the application**:
   ```bash
   npm run dev
   ```
   This command will start both the backend server (port 3001) and frontend development server (port 5173) concurrently.

4. **Open your browser**:
   Navigate to `http://localhost:5173` to access the chat application.

### Manual Setup (Alternative)

If you prefer to run servers separately:

1. **Start the backend server**:
   ```bash
   npm run server
   ```

2. **In a new terminal, start the frontend**:
   ```bash
   npm run client
   ```

## 📱 How to Use

1. **Enter your username** on the login screen
2. **Start chatting** instantly with other connected users
3. **View active users** in the sidebar (desktop) or users count (mobile)
4. **See typing indicators** when others are composing messages
5. **Enjoy smooth animations** and professional UI/UX

## 🎨 Design Features

- **Dark gradient theme** with professional color palette
- **Glass-morphism effects** with backdrop blur
- **Smooth message animations** with staggered fade-ins
- **Hover effects** on interactive elements
- **Responsive layout** that adapts to screen sizes
- **Custom scrollbars** with smooth scrolling
- **Typography hierarchy** for improved readability

## 🌐 Deployment

### GitHub Setup

1. **Initialize Git repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Real-time chat application"
   ```

2. **Create GitHub repository** and push:
   ```bash
   git remote add origin <https://github.com/Codenomic/Realtime-Chat-Application>
   git branch -M main
   git push -u origin main
   ```

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 📂 Project Structure

```
realtime-chat-app/
├── src/
│   ├── components/
│   │   ├── LoginScreen.tsx     # Username entry screen
│   │   └── ChatRoom.tsx        # Main chat interface
│   ├── App.tsx                 # Main application component
│   ├── index.css              # Global styles and animations
│   └── main.tsx               # Application entry point
├── server.js                   # Express + Socket.IO server
├── package.json               # Dependencies and scripts
└── README.md                  # This file
```

## 🎯 Key Features Implementation

### Real-time Communication
- Socket.IO integration for instant message delivery
- Connection status indicators
- Automatic reconnection handling

### User Experience
- Smooth message animations with CSS transitions
- Auto-scroll to latest messages
- Typing indicators for better interaction feedback
- Professional UI with consistent spacing and typography

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Adaptive layouts for different screen sizes
- Touch-friendly interactive elements

## 🔧 Customization

### Themes
Modify the gradient colors in `src/index.css` and component classes to change the theme.

### Animations
Adjust animation durations and effects in the CSS file and component classes.

### Features
Add new features by extending the Socket.IO event handlers in both client and server code.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Enjoy chatting!** 🎉
