# VidCon Architecture & Setup Guide

## Project Overview

**VidCon** is a full-stack real-time video conferencing and collaboration platform designed to teach modern web development across frontend, backend, and real-time communication technologies.

### Core Technologies
- **Frontend**: React 18, Vite, Socket.io Client
- **Backend**: Node.js, Express, Socket.io
- **Real-time Media**: WebRTC
- **Database**: MongoDB
- **Security**: JWT, bcryptjs, AES-256
- **Styling**: Modern CSS3 (Flexbox, Grid)

---

## 🏗️ Architecture Overview

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Browser (Frontend)                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  React Components (Pages, Components)                       │
│  ├── Authentication (Login/Register)                        │
│  ├── Dashboard (Room Management)                            │
│  └── Room (Video Conference UI)                             │
│                                                              │
│  State Management (React Context)                           │
│  ├── AuthContext (User, Token)                              │
│  └── Socket.io (Real-time Events)                           │
│                                                              │
└──────────┬────────────────────────────┬──────────────────────┘
           │                            │
      REST API                    WebSocket (Socket.io)
      HTTPS                       & WebRTC P2P Media
           │                            │
┌──────────▼────────────────────────────▼──────────────────────┐
│                    Node.js Backend Server                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Express.js API Routes                                       │
│  ├── POST /api/auth/register                                │
│  ├── POST /api/auth/login                                   │
│  ├── GET /api/rooms                                         │
│  └── GET /api/rooms/:roomId                                 │
│                                                              │
│  Socket.io Event Handlers                                    │
│  ├── Room Management (join, leave)                          │
│  ├── WebRTC Signaling (offer, answer, ICE)                  │
│  ├── Collaboration (chat, whiteboard, file)                 │
│  └── Screen Sharing                                         │
│                                                              │
│  Middleware                                                  │
│  ├── JWT Authentication                                     │
│  ├── CORS Configuration                                     │
│  └── Error Handling                                         │
│                                                              │
│  Database Models                                             │
│  ├── User (email, password, displayName)                    │
│  └── Room (name, participants, settings)                    │
│                                                              │
│  Utilities                                                   │
│  └── Encryption (AES-256)                                   │
│                                                              │
└──────────┬────────────────────────────────────────────────────┘
           │
      MongoDB Connection
           │
┌──────────▼────────────────────────────────────────────────────┐
│                     MongoDB Database                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Collections                                                 │
│  ├── users (email, hashedPassword, displayName, avatar)    │
│  └── rooms (name, isPrivate, createdBy, participants)      │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### WebRTC P2P Architecture

```
Browser A                               Browser B
┌─────────────────────┐                ┌──────────────────┐
│ getUserMedia()      │                │ getUserMedia()   │
│ Camera + Mic        │                │ Camera + Mic     │
└────────┬────────────┘                └────────┬─────────┘
         │                                      │
         ▼                                      ▼
┌─────────────────────────────┐        ┌──────────────────┐
│ RTCPeerConnection           │        │ RTCPeerConnection│
│                             │        │                  │
│ createOffer() ──────────────┼───────►│ setRemoteDesc()  │
│                             │        │ createAnswer()   │
│◄──────── Answer ────────────┼────────┤                  │
│                             │        │                  │
│ ICE Candidates ◄───────────►│        │ ICE Candidates   │
│                             │        │                  │
└────────┬────────────────────┼────────┴────────┬─────────┘
         │                    │                 │
         └────────┬───────────┘                 │
                  │                             │
         SRTP Encrypted Media Connection◄──────┘
```

---

## 📦 Directory Structure & File Purposes

### Backend

```
backend/
├── package.json               # Dependencies (express, socket.io, mongodb, etc)
├── .env.example              # Environment template
└── src/
    ├── index.js              # Server entry point (Express + Socket.io setup)
    ├── routes/
    │   ├── auth.js          # Register, Login endpoints
    │   └── rooms.js         # Room CRUD endpoints
    ├── handlers/
    │   └── socketHandlers.js # All Socket.io event handlers
    ├── models/
    │   ├── User.js          # User schema (Mongoose)
    │   └── Room.js          # Room schema (Mongoose)
    ├── middleware/
    │   └── auth.js          # JWT verification middleware
    └── utils/
        └── encryption.js    # AES-256 encryption/decryption
```

### Frontend

```
frontend/
├── package.json              # Dependencies (react, socket.io-client, etc)
├── vite.config.js           # Vite build configuration
├── index.html               # HTML entry point
└── src/
    ├── main.jsx             # React DOM render
    ├── App.jsx              # Main app component with routing
    ├── App.css              # Global styles
    ├── pages/
    │   ├── Login.jsx        # Login page
    │   ├── Register.jsx     # Registration page
    │   ├── Dashboard.jsx    # Room list & creation
    │   ├── Room.jsx         # Video conference interface (MAIN)
    │   └── Auth.css         # Auth pages styling
    ├── components/
    │   ├── VideoGrid.jsx    # Video display component
    │   ├── ChatPanel.jsx    # Chat messaging component
    │   ├── Whiteboard.jsx   # Drawing whiteboard component
    │   ├── Controls.jsx     # Control buttons (video, audio, etc)
    │   ├── ProtectedRoute.jsx # Auth-protected route wrapper
    │   └── *.css            # Component-specific styles
    └── context/
        ├── AuthContext.jsx   # Auth state management
        └── SocketContext.jsx # Socket.io state management
```

### Documentation

```
docs/
├── README.md                # Complete feature documentation
├── WEBRTC.md               # WebRTC implementation guide
├── SECURITY.md             # Security best practices
└── DEPLOYMENT.md           # Production deployment guide
```

---

## 🔐 Authentication Flow

```
1. User Registration
   ├─ POST /api/auth/register
   ├─ Validate email & password
   ├─ Hash password with bcryptjs (10 rounds)
   ├─ Create user in MongoDB
   ├─ Generate JWT token
   └─ Return token + user data

2. User Login
   ├─ POST /api/auth/login
   ├─ Find user by email
   ├─ Compare password with bcryptjs
   ├─ Generate new JWT token
   └─ Return token + user data

3. Protected Routes
   ├─ Store JWT in localStorage
   ├─ Include token in Authorization header
   ├─ Backend middleware verifies token
   └─ Proceed if valid, reject if invalid

4. Socket.io Connection
   ├─ Send token with handshake
   ├─ Verify token in Socket.io middleware
   └─ Set socket.userId if valid
```

---

## 📡 Real-Time Communication Flow

### Socket.io Events (Signaling)

```
User A joins room
├─ Emit: join-room { roomId, userId, displayName, token }
├─ Backend: Verify token, add to room
├─ Broadcast: user-joined { userId, displayName }
└─ Send: room-participants { participants: [userIds] }

User A initiates video call with User B
├─ Emit: webrtc-offer { toUserId, offer }
├─ Backend: Route to User B
├─ User B receives: webrtc-offer
├─ User B emits: webrtc-answer { toUserId, answer }
├─ User A receives: webrtc-answer
├─ Both exchange: ice-candidate { candidate }
└─ P2P connection established

Collaboration events
├─ chat-message → broadcast to room
├─ whiteboard-draw → broadcast to room
├─ file-share → send file data to others
├─ screen-share-start → notify others
└─ screen-share-stop → notify others
```

---

## 🚀 Setup Instructions

### Prerequisites
```bash
# Required
node --version    # 16+
npm --version     # 8+
mongod --version  # MongoDB running

# Recommended
git --version
curl --version
```

### 1. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your values
# At minimum:
# - JWT_SECRET (random string)
# - ENCRYPTION_KEY (32 bytes)
# - MONGODB_URI (local or Atlas)

# Start development server
npm run dev

# Server listens on localhost:5000
```

### 2. Frontend Setup

```bash
# Navigate to frontend (in another terminal)
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# App loads on http://localhost:3000
```

### 3. Test Locally

```
1. Open http://localhost:3000
2. Click "Register"
3. Create account: test1@local.com / password123
4. Create a room "Test Room"
5. Open new incognito window
6. Register: test2@local.com / password123
7. Find "Test Room" and join
8. Click room to start video conference
9. Allow camera/microphone
10. Test features:
    - 📹 Toggle video
    - 🎤 Toggle audio
    - 🖥️ Share screen
    - 💬 Send messages
    - 🎨 Draw on whiteboard
```

---

## 🔑 Key Implementation Details

### WebRTC Connection Lifecycle

```
1. Initialize
   └─ new RTCPeerConnection(config)

2. Add Local Tracks
   └─ peerConnection.addTrack(track, stream)

3. Create Offer (Initiator only)
   ├─ createOffer()
   ├─ setLocalDescription(offer)
   └─ Send offer via Socket.io

4. Receive Offer (Non-initiator)
   ├─ setRemoteDescription(offer)
   ├─ createAnswer()
   ├─ setLocalDescription(answer)
   └─ Send answer via Socket.io

5. ICE Candidate Exchange
   ├─ Gather candidates locally
   ├─ Send via Socket.io
   ├─ Add received candidates
   └─ Connection established when candidates found

6. Media Streaming
   └─ Automatic once candidates exchanged
       (SRTP-encrypted, P2P direct)
```

### Authentication Middleware

```javascript
// All protected routes use this:
verifyToken(req, res, next) {
  1. Get token from Authorization header
  2. Verify signature with JWT_SECRET
  3. If valid: set req.userId and continue
  4. If invalid: return 401 Unauthorized
}
```

### Socket.io Authentication

```javascript
// On connection:
io.use((socket, next) => {
  1. Get token from socket.handshake.auth
  2. Verify with jwt.verify()
  3. If valid: set socket.userId and allow
  4. If invalid: return Authentication error
})
```

---

## 🧪 Testing Checklist

### Local Testing
- [ ] Two users can join same room
- [ ] Video/audio works both ways
- [ ] Chat messages sync
- [ ] Whiteboard drawing syncs
- [ ] File sharing works
- [ ] Screen share starts/stops
- [ ] Users can leave and rejoin
- [ ] Browser refresh reconnects

### Security Testing
- [ ] Invalid login rejected
- [ ] Expired token rejected
- [ ] CORS blocks unauthorized origins
- [ ] Passwords hashed in DB
- [ ] Private rooms restricted

### Performance Testing
- [ ] Video latency < 150ms
- [ ] Connection time < 3s
- [ ] No memory leaks
- [ ] Handles 10+ simultaneous users

---

## 🐛 Common Issues & Debugging

### Backend Issues

**Port already in use**
```bash
# Find what's using port 5000
lsof -i :5000

# Kill process
kill -9 <PID>

# Or use different port
PORT=5001 npm start
```

**MongoDB connection error**
```bash
# Verify MongoDB is running
mongosh

# Check connection string in .env
MONGODB_URI=mongodb://localhost:27017/vidcon

# For MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vidcon
```

**Socket.io authentication error**
```
Solution: Check JWT_SECRET matches in .env
         Verify token being sent from frontend
```

### Frontend Issues

**Camera not working**
```
1. Check browser privacy settings
   - Chrome: Settings → Privacy → Camera
   - Firefox: about:preferences → Privacy
2. Ensure HTTPS (or localhost)
3. Check device not in use
4. Try different browser
```

**No WebRTC connection**
```
1. Check browser console (F12)
2. Verify STUN servers accessible
3. Check firewall/NAT
4. Test with different network
```

**Socket not connecting**
```
1. Verify backend is running
2. Check backend URL in fetch/socket
3. Clear browser cache
4. Check CORS settings
```

---

## 📊 Performance Optimization

### Frontend
- Lazy load components
- Memoize expensive computations
- Optimize re-renders
- Use compression
- Cache media assets

### Backend
- Connection pooling for DB
- Gzip compression
- Rate limiting
- Load balancing
- Caching strategies

### WebRTC
- Adaptive bitrate
- Bandwidth constraints
- Media constraints:
  ```javascript
  video: { width: { max: 640 }, height: { max: 480 } }
  audio: { echoCancellation: true, noiseSuppression: true }
  ```

---

## 🚢 Production Deployment

### Checklist
- [ ] Set strong JWT_SECRET
- [ ] Set strong ENCRYPTION_KEY
- [ ] Use MongoDB Atlas
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS for production domain
- [ ] Add rate limiting
- [ ] Set up monitoring
- [ ] Configure TURN servers
- [ ] Test with 50+ concurrent users
- [ ] Load test
- [ ] Security audit
- [ ] Backup strategy

See [docs/DEPLOYMENT.md](../docs/DEPLOYMENT.md) for detailed steps.

---

## 📚 Learning Path

### Week 1: Frontend Basics
- [ ] Understand React hooks
- [ ] Build UI components
- [ ] Style with CSS
- [ ] Test locally

### Week 2: Backend & API
- [ ] Set up Express server
- [ ] Create REST endpoints
- [ ] Connect to MongoDB
- [ ] Test with Postman

### Week 3: Real-Time
- [ ] Learn Socket.io basics
- [ ] Implement room joining
- [ ] Add chat functionality
- [ ] Test synchronization

### Week 4: WebRTC
- [ ] Understand WebRTC basics
- [ ] Implement peer connections
- [ ] Handle offer/answer
- [ ] Debug ICE candidates

### Week 5: Collaboration Features
- [ ] Implement whiteboard
- [ ] Add file sharing
- [ ] Add screen sharing
- [ ] Optimize performance

### Week 6: Security & Deployment
- [ ] Understand JWT
- [ ] Implement encryption
- [ ] Security hardening
- [ ] Deploy to production

---

## 🎓 Key Learning Objectives Achieved

✅ Full-stack development (frontend + backend)
✅ Real-time communication (WebRTC, Socket.io)
✅ Database design and queries (MongoDB)
✅ API design and implementation
✅ Authentication and security
✅ Data encryption
✅ Peer-to-peer communication
✅ Responsive UI design
✅ Error handling and logging
✅ Production deployment

---

## 📞 Support

For help, check:
1. [QUICKSTART.md](../QUICKSTART.md) - 5-minute setup
2. [docs/README.md](../docs/README.md) - Feature guide
3. [docs/WEBRTC.md](../docs/WEBRTC.md) - WebRTC details
4. [docs/SECURITY.md](../docs/SECURITY.md) - Security guide
5. [docs/DEPLOYMENT.md](../docs/DEPLOYMENT.md) - Deploy guide

---

**Happy coding! 🚀**

This project provides a solid foundation for understanding modern web development.
Use it as a learning tool and build amazing features on top!
