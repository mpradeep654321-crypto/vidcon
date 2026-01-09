import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import { Room } from '../models/Room.js';

const router = express.Router();

// Create room
router.post('/', verifyToken, async (req, res) => {
  try {
    const { name, isPrivate } = req.body;
    const userId = req.userId;

    const room = new Room({
      name,
      isPrivate,
      createdBy: userId,
      participants: [userId]
    });

    await room.save();
    res.json(room);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all public rooms
router.get('/', verifyToken, async (req, res) => {
  try {
    const rooms = await Room.find({ isPrivate: false });
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get room by ID
router.get('/:roomId', verifyToken, async (req, res) => {
  try {
    const room = await Room.findById(req.params.roomId);
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }
    res.json(room);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
