import { verifySocketToken } from '../middleware/auth.js';

const rooms = new Map(); // roomId -> { participants: Set, whiteboardState: ... }

export const initializeSocketHandlers = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // User joins room
    socket.on('join-room', (data) => {
      const { roomId, userId, displayName, token } = data;
      
      // Verify token
      const decoded = verifySocketToken(token);
      if (!decoded) {
        socket.emit('error', { message: 'Invalid token' });
        return;
      }

      socket.join(roomId);
      socket.userId = userId;
      socket.displayName = displayName;
      socket.roomId = roomId;

      // Initialize room if not exists
      if (!rooms.has(roomId)) {
        rooms.set(roomId, {
          participants: new Set(),
          whiteboardState: [],
          sharedFiles: []
        });
      }

      const room = rooms.get(roomId);
      room.participants.add(userId);

      // Notify others that user joined
      socket.to(roomId).emit('user-joined', {
        userId,
        displayName
      });

      // Send current participants to joined user
      socket.emit('room-participants', {
        participants: Array.from(room.participants)
      });
    });

    // WebRTC Offer
    socket.on('webrtc-offer', (data) => {
      const { toUserId, offer, fromUserId } = data;
      io.to(`${socket.roomId}:${toUserId}`).emit('webrtc-offer', {
        offer,
        fromUserId
      });
    });

    // WebRTC Answer
    socket.on('webrtc-answer', (data) => {
      const { toUserId, answer, fromUserId } = data;
      io.to(`${socket.roomId}:${toUserId}`).emit('webrtc-answer', {
        answer,
        fromUserId
      });
    });

    // ICE Candidate
    socket.on('ice-candidate', (data) => {
      const { toUserId, candidate, fromUserId } = data;
      io.to(`${socket.roomId}:${toUserId}`).emit('ice-candidate', {
        candidate,
        fromUserId
      });
    });

    // Screen Share Start
    socket.on('screen-share-start', () => {
      socket.to(socket.roomId).emit('screen-share-started', {
        userId: socket.userId,
        displayName: socket.displayName
      });
    });

    // Screen Share Stop
    socket.on('screen-share-stop', () => {
      socket.to(socket.roomId).emit('screen-share-stopped', {
        userId: socket.userId
      });
    });

    // Whiteboard Draw
    socket.on('whiteboard-draw', (data) => {
      const room = rooms.get(socket.roomId);
      if (room) {
        room.whiteboardState.push(data);
      }
      socket.to(socket.roomId).emit('whiteboard-draw', data);
    });

    // Whiteboard Clear
    socket.on('whiteboard-clear', () => {
      const room = rooms.get(socket.roomId);
      if (room) {
        room.whiteboardState = [];
      }
      socket.to(socket.roomId).emit('whiteboard-clear');
    });

    // File Share
    socket.on('file-share', (data) => {
      const room = rooms.get(socket.roomId);
      if (room) {
        room.sharedFiles.push({
          fileName: data.fileName,
          uploadedBy: socket.displayName,
          timestamp: Date.now()
        });
      }
      socket.to(socket.roomId).emit('file-shared', {
        fileName: data.fileName,
        uploadedBy: socket.displayName,
        fileData: data.fileData
      });
    });

    // Chat Message
    socket.on('chat-message', (message) => {
      io.to(socket.roomId).emit('chat-message', {
        userId: socket.userId,
        displayName: socket.displayName,
        message,
        timestamp: Date.now()
      });
    });

    // User leaves room
    socket.on('leave-room', () => {
      const room = rooms.get(socket.roomId);
      if (room) {
        room.participants.delete(socket.userId);
      }
      socket.to(socket.roomId).emit('user-left', {
        userId: socket.userId
      });
      socket.leave(socket.roomId);
    });

    // Disconnect
    socket.on('disconnect', () => {
      if (socket.roomId) {
        const room = rooms.get(socket.roomId);
        if (room) {
          room.participants.delete(socket.userId);
        }
        socket.to(socket.roomId).emit('user-left', {
          userId: socket.userId
        });
      }
      console.log('User disconnected:', socket.id);
    });
  });
};
