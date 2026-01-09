# VidCon - Real-Time Video Conferencing & Collaboration Platform

> A production-ready video conferencing app built with **WebRTC**, **Socket.io**, **React**, and **Node.js**

![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node.js](https://img.shields.io/badge/Node.js-18+-blue.svg)
![React](https://img.shields.io/badge/React-18+-blue.svg)

## 🎯 Features

### Core Capabilities
- 🎥 **Multi-User Video Calling** - Peer-to-peer real-time video
- 🖥️ **Screen Sharing** - Share your screen with all participants
- 📄 **File Sharing** - Send and receive files during calls
- 🎨 **Interactive Whiteboard** - Real-time collaborative drawing
- 💬 **Chat** - Text messaging with timestamps
- 🔐 **Data Encryption** - AES-256 encryption for security
- 🔑 **User Authentication** - JWT-based secure authentication

### Technical Stack
- **Frontend**: React 18 + Vite + Socket.io Client
- **Backend**: Node.js + Express + Socket.io
- **Real-time Media**: WebRTC (Peer-to-Peer)
- **Database**: MongoDB
- **Security**: JWT, bcryptjs, AES-256
- **Styling**: CSS3 (Flexbox, Grid, Animations)

## 📁 Project Structure

```
vidcon/
├── frontend/                 # React application
│   ├── src/pages/           # Page components (Login, Register, Dashboard, Room)
│   ├── src/components/      # Reusable components (Video, Chat, Whiteboard, Controls)
│   └── src/context/         # React Context (Auth, Socket)
├── backend/                  # Node.js backend
│   └── src/                 # API routes, handlers, models, middleware
├── docs/                     # Complete documentation
│   ├── README.md            # Full feature guide
│   ├── WEBRTC.md            # WebRTC implementation details
│   ├── SECURITY.md          # Security best practices
│   └── DEPLOYMENT.md        # Production deployment guide
└── QUICKSTART.md            # 5-minute setup guide
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MongoDB (local or Atlas)
- Modern browser with WebRTC support

### Backend Setup (5 minutes)

```bash
cd backend
npm install
cp .env.example .env
nano .env  # Edit with your config
npm start
```

Backend runs on `http://localhost:5000`

### Frontend Setup (5 minutes)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`

### Test Locally
1. Register two users
2. Create a room and join from both accounts
3. Allow camera/microphone access
4. Test video, screen share, chat, whiteboard

> **Full setup guide:** See [QUICKSTART.md](QUICKSTART.md)

## 🎓 Learn Full-Stack Development

This comprehensive project teaches:

### Frontend Development
- React hooks and context API
- Real-time WebRTC integration
- Socket.io event handling
- CSS layouts and animations
- Component architecture

### Backend Development
- REST API design with Express.js
- JWT authentication and authorization
- MongoDB integration
- Socket.io real-time events
- Security best practices

### Real-Time Communication
- WebRTC peer connections
- SDP offer/answer signaling
- ICE candidate gathering
- Media stream management
- Stream switching (video ↔ screen share)

### Security & Encryption
- Password hashing with bcryptjs
- JWT token validation
- AES-256 data encryption
- DTLS-SRTP for media streams
- CORS configuration

### DevOps & Deployment
- Environment variable management
- MongoDB Atlas setup
- Cloud deployment (Railway, Vercel, AWS)
- HTTPS/SSL configuration
- Monitoring and logging

## 📚 Documentation

| Guide | Purpose |
|-------|---------|
| [QUICKSTART.md](QUICKSTART.md) | Get started in 5 minutes |
| [docs/README.md](docs/README.md) | Complete feature documentation |
| [docs/WEBRTC.md](docs/WEBRTC.md) | WebRTC architecture & implementation |
| [docs/SECURITY.md](docs/SECURITY.md) | Security hardening & best practices |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Production deployment guide |

## 🔐 Security Features

### Authentication
- JWT-based token system
- Bcryptjs password hashing (10 rounds)
- Protected API endpoints
- Token expiration and validation

### Data Protection
- AES-256 encryption for sensitive data
- HTTPS/TLS for transport security
- DTLS-SRTP encryption for WebRTC media
- CORS whitelist configuration

### WebRTC Security
- Automatic DTLS handshake
- Perfect Forward Secrecy
- STUN/TURN servers for NAT traversal

## 🔄 WebRTC Flow

```
┌─────────────┐ SDP Offer/Answer ┌─────────────┐
│  Browser A  │◄────────────────►│  Browser B  │
│             │   ICE Candidates │             │
│  RTCPeer    │◄────────────────►│  RTCPeer    │
│  Connection │                  │  Connection │
└──────┬──────┘                  └──────┬──────┘
       │         Encrypted Media        │
       │   (DTLS-SRTP Direct P2P)       │
       └────────────────────────────────┘
       
       Socket.io (Signaling Only)
```

## 🌟 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Rooms
- `GET /api/rooms` - List all public rooms
- `POST /api/rooms` - Create new room
- `GET /api/rooms/:roomId` - Get room details

## 🔔 Socket.io Events

### Room Management
- `join-room` - User joins a video room
- `user-joined` - Broadcast when user joins
- `user-left` - Broadcast when user leaves

### WebRTC Signaling
- `webrtc-offer` - SDP offer for peer connection
- `webrtc-answer` - SDP answer response
- `ice-candidate` - ICE candidate exchange

### Collaboration
- `chat-message` - Text messages
- `file-share` - File sharing
- `whiteboard-draw` - Drawing strokes
- `whiteboard-clear` - Clear whiteboard
- `screen-share-start` - Screen share started
- `screen-share-stop` - Screen share stopped

## 🛠️ Key Technologies

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 18 | UI framework |
| Build Tool | Vite | Fast development build |
| State Management | React Context | Global state |
| Real-time | Socket.io | Signaling & events |
| Media | WebRTC | P2P video/audio |
| Backend | Express.js | REST API server |
| Real-time Server | Socket.io | Event broadcasting |
| Database | MongoDB | Data persistence |
| Authentication | JWT | Secure tokens |
| Password Security | bcryptjs | Password hashing |
| Encryption | AES-256 | Data encryption |

## 📊 Features Checklist

| Feature | Status | Details |
|---------|--------|---------|
| Video Calling | ✅ | Multi-user P2P video |
| Screen Sharing | ✅ | Share and stop anytime |
| File Sharing | ✅ | Send files in chat |
| Whiteboard | ✅ | Real-time drawing |
| Chat | ✅ | Text messages with timestamps |
| User Auth | ✅ | JWT-based authentication |
| Encryption | ✅ | AES-256 for data |
| Room Management | ✅ | Create/join public/private rooms |
| Participant List | ✅ | See all users in room |
| Audio Control | ✅ | Toggle microphone |
| Video Control | ✅ | Toggle camera |

## 📦 Deployment Options

### Frontend
- **Vercel** - One-click deployment from GitHub
- **Netlify** - Drag-and-drop or GitHub integration
- **AWS S3 + CloudFront** - CDN distribution
- **GitHub Pages** - Simple static hosting

### Backend
- **Railway** - Modern cloud platform for Node.js
- **Heroku** - Easy app deployment
- **AWS EC2** - Virtual machine hosting
- **DigitalOcean** - Simple VPS hosting
- **Render** - Free tier available

### Database
- **MongoDB Atlas** - Cloud database (free tier)
- **AWS MongoDB** - Managed service
- **Self-hosted** - On your own server

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed steps.

## 🐛 Common Issues & Solutions

### Camera/Microphone Not Working
- Check browser permissions
- Use HTTPS in production (localhost OK)
- Try different browser
- Ensure device not in use elsewhere

### Connection Issues
- Verify backend is running
- Check STUN servers are accessible
- Review browser console for errors
- Test with different network

### Database Connection Error
- Verify MongoDB is running
- Check `MONGODB_URI` in `.env`
- Ensure database exists
- Verify network connectivity

> **More help:** See [QUICKSTART.md](QUICKSTART.md#troubleshooting)

## 🚀 Advanced Features (Ideas for Enhancement)

- [ ] Video recording and playback
- [ ] Room scheduling and calendar integration
- [ ] Virtual backgrounds using ML
- [ ] Hand raising for Q&A
- [ ] Emoji reactions
- [ ] Bandwidth optimization
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard
- [ ] Admin control panel
- [ ] Accessibility improvements (WCAG)
- [ ] Translation/subtitles
- [ ] Meeting transcription

## 📈 Performance Targets

- Video latency: < 150ms
- Connection time: < 3 seconds
- Frame rate: 30fps+
- Resolution: 720p adaptive
- Bandwidth: 2-5 Mbps per stream
- Uptime: 99.9%+

## 🤝 Contributing

Contributions welcome! Areas for improvement:
- Add unit/integration tests
- Improve error handling and UX
- Optimize video quality and bandwidth
- Add more encryption options
- Improve accessibility (WCAG)
- Add comprehensive tests
- Performance optimization
- Documentation improvements

## 📝 Development Tips

### Add a New Feature
```bash
# 1. Create component
frontend/src/components/NewFeature.jsx

# 2. Add Socket event handler
backend/src/handlers/socketHandlers.js

# 3. Emit from component
socket.emit('new-feature', data);

# 4. Test with multiple users
```

### Debug WebRTC
```javascript
// In browser console
peerConnection.getStats().then(report => {
  report.forEach(stats => console.log(stats.type, stats));
});
```

### Monitor Socket Events
```javascript
socket.onAny((event, ...args) => {
  console.log('Socket:', event, args);
});
```

## 📄 License

MIT License - Feel free to use for learning and commercial projects

## 🙋 Getting Help

1. **Quick Start**: Read [QUICKSTART.md](QUICKSTART.md)
2. **Full Documentation**: Check [docs/README.md](docs/README.md)
3. **WebRTC Questions**: See [docs/WEBRTC.md](docs/WEBRTC.md)
4. **Security Issues**: Review [docs/SECURITY.md](docs/SECURITY.md)
5. **Deployment Help**: Follow [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

## 🎉 Ready to Start?

```bash
# Clone and setup
git clone <repo>
cd vidcon

# Follow QUICKSTART.md
cat QUICKSTART.md
```

---

**Built with ❤️ for real-time communication**

- 🚀 [Get Started in 5 Minutes](QUICKSTART.md)
- 📚 [Read Full Documentation](docs/README.md)
- 🔐 [Learn Security Best Practices](docs/SECURITY.md)
- 🚢 [Deploy to Production](docs/DEPLOYMENT.md)

**Happy coding!**
