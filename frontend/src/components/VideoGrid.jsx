import React, { useRef, useEffect } from 'react';
import './VideoGrid.css';

export const VideoGrid = ({ localStream, remoteStreams, participants }) => {
  const localVideoRef = useRef(null);
  const remoteRefs = useRef({});

  useEffect(() => {
    if (localVideoRef.current && localStream) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream]);

  useEffect(() => {
    Object.keys(remoteStreams).forEach(userId => {
      if (remoteRefs.current[userId]) {
        remoteRefs.current[userId].srcObject = remoteStreams[userId];
      }
    });
  }, [remoteStreams]);

  return (
    <div className="video-grid">
      <div className="video-container local">
        <video ref={localVideoRef} autoPlay muted playsInline />
        <p className="video-label">You</p>
      </div>

      {participants.map(userId => (
        <div key={userId} className="video-container remote">
          <video
            ref={el => {
              if (el) remoteRefs.current[userId] = el;
            }}
            autoPlay
            playsInline
          />
          <p className="video-label">Participant {userId.slice(0, 4)}</p>
        </div>
      ))}
    </div>
  );
};
