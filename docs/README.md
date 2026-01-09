# VidCon - Real-Time Video Conferencing & Collaboration App

A full-stack video conferencing platform built with **WebRTC**, **Socket.io**, **React**, and **Node.js**. Features multi-user video calls, screen sharing, file sharing, interactive whiteboard, and encrypted communication.

## 🎯 Features

### Core Features
- **Multi-user Video Calling**: Real-time peer-to-peer video communication
- **Screen Sharing**: Share your screen with other participants
- **File Sharing**: Send and receive files during calls
- **Interactive Whiteboard**: Draw, write, and collaborate in real-time
- **Chat**: Text-based messaging with participants
- **Data Encryption**: End-to-end encryption for sensitive data
- **User Authentication**: Secure login/registration system

### Technical Highlights
- **WebRTC** for peer-to-peer media streaming
- **Socket.io** for real-time signaling and events
- **JWT** for authentication
- **Bcrypt** for password hashing
- **AES-256** encryption for data security
- **React** for responsive UI
- **Express.js** for backend API

## 📁 Project Structure

```
vidcon/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── pages/           # Page components (Login, Register, Dashboard, Room)
│   │   ├── components/      # Reusable components (Video, Chat, Whiteboard, Controls)
│   │   ├── context/         # React context (Auth, Socket)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/                  # Node.js backend
│   ├── src/
│   │   ├── routes/          # API routes (auth, rooms)
│   │   ├── handlers/        # Socket.io handlers
│   │   ├── models/          # Database models (User, Room)
│   │   ├── middleware/      # Auth middleware
│   │   ├── utils/           # Encryption utilities
│   │   └── index.js         # Entry point
│   ├── .env.example
│   └── package.json
│
└── docs/                     # Documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- MongoDB (for user/room data)
- Modern browser with WebRTC support

### Backend Setup

1. **Install dependencies**:
   ```bash
   cd backend
   npm install
   ```

2. **Create `.env` file**:
   ```bash
   cp .env.example .env
   ```

3. **Configure environment variables**:
   ```env
   PORT=5000
   JWT_SECRET=your_secure_jwt_secret_key
   MONGODB_URI=mongodb://localhost:27017/vidcon
   NODE_ENV=development
   ENCRYPTION_KEY=your_32_byte_encryption_key_here
   ```

4. **Start MongoDB** (if not running):
   ```bash
   mongod
   ```

5. **Run the server**:
   ```bash
   npm start
   # For development with auto-reload:
   npm run dev
   ```

### Frontend Setup

1. **Install dependencies**:
   ```bash
   cd frontend
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   ```
   http://localhost:3000
   ```

## 🔐 Authentication Flow

```
1. User registers with email & password
2. Password is hashed using bcryptjs
3. JWT token is issued and stored in localStorage
4. Token is sent with each API request
5. Token is verified for protected routes
```

## 📡 WebRTC Flow

```
1. User A joins room → sends SDP offer via Socket.io
2. User B receives offer → creates SDP answer
3. Both exchange ICE candidates for connection
4. Once connected → media streams flow peer-to-peer
5. Socket.io only handles signaling, not media
```

## 🎨 UI Components

### Pages
- **Login**: User authentication
- **Register**: New user registration
- **Dashboard**: View/create rooms
- **Room**: Video conference interface

### Components
- **VideoGrid**: Displays local + remote video streams
- **Controls**: Video, audio, screen share, file share buttons
- **ChatPanel**: Real-time text messaging
- **Whiteboard**: Collaborative drawing canvas

## 🔒 Security Features

### Authentication
- JWT-based token system
- Password hashing with bcryptjs
- Protected routes with middleware

### Data Encryption
- AES-256 encryption for sensitive data
- HTTPS recommended for production
- CORS configuration for API security

### WebRTC Security
- DTLS encryption for media streams
- SRTP for encrypted media transport
- STUN/TURN servers for NAT traversal

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Rooms
- `GET /api/rooms` - Get all public rooms
- `POST /api/rooms` - Create new room
- `GET /api/rooms/:roomId` - Get room details

## 🔄 Socket.io Events

### Room Events
- `join-room` - User joins a room
- `user-joined` - Broadcast when user joins
- `user-left` - Broadcast when user leaves
- `leave-room` - User explicitly leaves

### WebRTC Events
- `webrtc-offer` - SDP offer for peer connection
- `webrtc-answer` - SDP answer response
- `ice-candidate` - ICE candidate for connection

### Collaboration Events
- `chat-message` - Text message
- `file-share` - File sharing
- `whiteboard-draw` - Drawing data
- `whiteboard-clear` - Clear whiteboard
- `screen-share-start` - Screen share started
- `screen-share-stop` - Screen share stopped

## 🌟 Key Technologies

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Socket.io Client |
| Backend | Node.js, Express, Socket.io |
| Real-time Media | WebRTC |
| Database | MongoDB |
| Authentication | JWT, bcryptjs |
| Encryption | AES-256 (crypto module) |
| Styling | CSS3, Flexbox, Grid |

## 🎓 Learning Outcomes

This project provides hands-on experience with:

1. **Frontend Development**
   - React hooks and context API
   - Component composition
   - Real-time UI updates
   - CSS layouts and animations

2. **Backend Development**
   - Express.js REST APIs
   - JWT authentication
   - MongoDB integration
   - Socket.io event handling

3. **Real-Time Communication**
   - WebRTC peer connections
   - SDP offer/answer exchange
   - ICE candidate handling
   - Media stream management

4. **Security**
   - Password hashing
   - JWT token validation
   - Data encryption
   - CORS and auth middleware

5. **Deployment Ready**
   - Environment variables
   - Error handling
   - Scalable architecture

## 🚢 Production Deployment

### Before going live:
- [ ] Use HTTPS with valid SSL certificates
- [ ] Configure production-grade TURN servers
- [ ] Set strong JWT secrets
- [ ] Use secure MongoDB Atlas or self-hosted MongoDB
- [ ] Enable rate limiting and DDoS protection
- [ ] Set up monitoring and logging
- [ ] Use environment-specific configs
- [ ] Implement recording and analytics
- [ ] Add admin dashboard for room management

### Deployment Options
- **Frontend**: Vercel, Netlify, AWS S3 + CloudFront
- **Backend**: Heroku, AWS EC2, DigitalOcean, Railway
- **Database**: MongoDB Atlas, AWS RDS
- **Media**: AWS Kinesis Video Streams, Agora, Twilio

## 📚 Further Enhancements

- [ ] Recording & playback
- [ ] Room scheduling
- [ ] User presence indicators
- [ ] Message history persistence
- [ ] Advanced whiteboard features (shapes, colors)
- [ ] Bandwidth optimization
- [ ] Mobile app (React Native)
- [ ] AI-powered features (speech-to-text, virtual backgrounds)
- [ ] Integration with calendar services
- [ ] Accessibility improvements (WCAG)

## 🐛 Common Issues & Fixes

### Camera/Microphone not accessible
- Check browser permissions
- Use HTTPS in production (required for getUserMedia)
- Verify device is not in use by another app

### No video connection
- Check NAT/firewall settings
- Verify STUN servers are accessible
- Ensure peer connection is properly established

### Whiteboard not syncing
- Check Socket.io connection status
- Verify room ID consistency
- Clear browser cache if needed

## 📄 License

MIT License - Feel free to use this for learning and commercial projects!

---

**Happy coding! 🎉**

Build something amazing with this foundation!
