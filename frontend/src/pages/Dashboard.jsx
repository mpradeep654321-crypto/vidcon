import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Dashboard.css';

function Dashboard() {
  const [rooms, setRooms] = useState([]);
  const [newRoomName, setNewRoomName] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [loading, setLoading] = useState(true);
  const { user, logout, token } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const response = await axios.get('/api/rooms', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRooms(response.data);
    } catch (error) {
      console.error('Failed to fetch rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  const createRoom = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        '/api/rooms',
        { name: newRoomName, isPrivate },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRooms([...rooms, response.data]);
      setNewRoomName('');
      setIsPrivate(false);
    } catch (error) {
      console.error('Failed to create room:', error);
    }
  };

  const joinRoom = (roomId) => {
    navigate(`/room/${roomId}`);
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>VidCon</h1>
        <div className="header-actions">
          <span>Welcome, {user?.displayName}</span>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="create-room">
          <h2>Create a Room</h2>
          <form onSubmit={createRoom}>
            <input
              type="text"
              placeholder="Room name"
              value={newRoomName}
              onChange={(e) => setNewRoomName(e.target.value)}
              required
            />
            <label>
              <input
                type="checkbox"
                checked={isPrivate}
                onChange={(e) => setIsPrivate(e.target.checked)}
              />
              Private Room
            </label>
            <button type="submit">Create Room</button>
          </form>
        </section>

        <section className="rooms-section">
          <h2>Available Rooms</h2>
          {loading ? (
            <p>Loading rooms...</p>
          ) : rooms.length === 0 ? (
            <p>No rooms available</p>
          ) : (
            <div className="rooms-grid">
              {rooms.map(room => (
                <div key={room._id} className="room-card">
                  <h3>{room.name}</h3>
                  <p className="room-info">
                    {room.isPrivate ? '🔒 Private' : '🔓 Public'} •
                    {' '}{room.participants.length} participants
                  </p>
                  <button onClick={() => joinRoom(room._id)}>Join Room</button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
