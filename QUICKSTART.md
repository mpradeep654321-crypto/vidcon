# Quick Start Guide

## 5-Minute Setup

### Step 1: Clone and Setup Backend

```bash
cd backend
npm install

# Create .env file
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
JWT_SECRET=dev_secret_key_12345
MONGODB_URI=mongodb://localhost:27017/vidcon
NODE_ENV=development
ENCRYPTION_KEY=dev_encryption_key_32bytes1
```

**Start Backend**:
```bash
npm start
# Or for development with auto-reload:
npm run dev
```

Backend runs on `http://localhost:5000`

### Step 2: Setup Frontend

```bash
cd frontend
npm install

npm run dev
```

Frontend runs on `http://localhost:3000`

### Step 3: Test the App

1. **Open** `http://localhost:3000` in your browser
2. **Register** a new account (e.g., `user1@test.com`)
3. **Create a room** with a name
4. **Open another browser window** and login as different user
5. **Join the same room** from the second account
6. **Click on room** to join video conference
7. **Allow camera/microphone** when prompted
8. **Test features**:
   - Toggle video/audio with buttons
   - Share screen with 🖥️ button
   - Send chat messages
   - Draw on whiteboard

## Troubleshooting

### Camera/Microphone not working
- Check browser permissions (Settings → Privacy)
- Must use HTTPS for production (localhost works)
- Try a different browser (Chrome, Firefox, Edge, Safari)

### Connection error
- Verify backend is running (`npm start` in backend folder)
- Check if port 5000 is available
- Clear browser cache (Ctrl+Shift+Del)

### No MongoDB
For quick testing without MongoDB:
```javascript
// In backend/src/models/User.js
// Comment out MongoDB code
// Add in-memory storage instead:
const users = new Map();
```

### Port already in use
```bash
# Find process using port 5000
lsof -i :5000

# Kill process
kill -9 <PID>

# Or use different port
PORT=5001 npm start
```

## Project Structure at a Glance

```
vidcon/
├── frontend/              # React app
│   └── src/pages/        # Login, Register, Dashboard, Room
├── backend/              # Node.js server
│   └── src/routes/       # API endpoints
├── docs/                 # Documentation
│   ├── README.md        # Full guide
│   ├── WEBRTC.md        # WebRTC details
│   ├── SECURITY.md      # Security best practices
│   └── DEPLOYMENT.md    # Production deployment
└── README.md            # This file
```

## Key Features Demo

### Video Calling ✅
- Multi-user support
- Peer-to-peer connection
- Audio/video toggle

### Screen Sharing ✅
- Share your screen
- Stop sharing anytime

### File Sharing ✅
- Send files in chat
- Receive files from others

### Whiteboard ✅
- Draw/write in real-time
- Sync across all participants
- Clear canvas button

### Chat ✅
- Text messages
- Timestamps
- Participant list

### Security ✅
- Password encryption
- JWT authentication
- Data encryption option

## Next Steps

1. **Explore the code**: Check `frontend/src/pages/Room.jsx` for video logic
2. **Customize UI**: Edit CSS files in `frontend/src/` folders
3. **Add features**: Implement recording, reactions, effects
4. **Deploy**: Follow `docs/DEPLOYMENT.md` guide
5. **Secure**: Review `docs/SECURITY.md` checklist

## Development Tips

### Add a new feature
1. Create component in `frontend/src/components/`
2. Add socket event in `backend/src/handlers/socketHandlers.js`
3. Emit from component and listen in handler
4. Test locally before deploying

### Debug WebRTC
```javascript
// In browser console
peerConnection.getStats().then(report => {
  report.forEach(stats => console.log(stats.type, stats));
});
```

### Monitor Socket.io
```javascript
// In backend/src/index.js
io.on('connection', (socket) => {
  console.log('Events:', Object.keys(socket.listeners));
});
```

## Learning Resources

- **WebRTC**: [MDN WebRTC API](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API)
- **Socket.io**: [Socket.io Documentation](https://socket.io/docs/)
- **React**: [React Hooks](https://react.dev/reference/react)
- **Security**: [OWASP](https://owasp.org/www-project-top-ten/)

## Production Checklist

Before deploying to production:
- [ ] Set strong JWT_SECRET
- [ ] Set strong ENCRYPTION_KEY
- [ ] Use MongoDB Atlas or secure DB
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS properly
- [ ] Add rate limiting
- [ ] Set up monitoring
- [ ] Configure TURN servers
- [ ] Test on multiple browsers
- [ ] Load test with multiple users

---

**Questions?** Check `docs/` for detailed guides!

**Happy coding!** 🚀
