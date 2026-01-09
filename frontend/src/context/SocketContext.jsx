import React, { createContext, useState, useCallback } from 'react';
import io from 'socket.io-client';

export const SocketContext = createContext();

export const SocketProvider = ({ children, token }) => {
  const [socket, setSocket] = useState(null);
  const [remoteStreams, setRemoteStreams] = useState({});
  const [participants, setParticipants] = useState([]);

  const connectSocket = useCallback((roomId) => {
    const newSocket = io('http://localhost:5000', {
      query: { token }
    });

    newSocket.on('connect', () => {
      console.log('Socket connected');
    });

    newSocket.on('room-participants', (data) => {
      setParticipants(data.participants);
    });

    newSocket.on('user-joined', (data) => {
      setParticipants(prev => [...prev, data.userId]);
    });

    newSocket.on('user-left', (data) => {
      setParticipants(prev => prev.filter(id => id !== data.userId));
      setRemoteStreams(prev => {
        const updated = { ...prev };
        delete updated[data.userId];
        return updated;
      });
    });

    setSocket(newSocket);
    return newSocket;
  }, [token]);

  return (
    <SocketContext.Provider value={{ socket, connectSocket, remoteStreams, setRemoteStreams, participants }}>
      {children}
    </SocketContext.Provider>
  );
};
