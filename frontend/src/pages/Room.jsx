import React, { useState, useEffect, useContext, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import io from 'socket.io-client';
import { AuthContext } from '../context/AuthContext';
import { VideoGrid } from '../components/VideoGrid';
import { Controls } from '../components/Controls';
import { ChatPanel } from '../components/ChatPanel';
import { Whiteboard } from '../components/Whiteboard';
import './Room.css';

function Room() {
  const { roomId } = useParams();
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [localStream, setLocalStream] = useState(null);
  const [remoteStreams, setRemoteStreams] = useState({});
  const [participants, setParticipants] = useState([]);
  const [messages, setMessages] = useState([]);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [screenSharing, setScreenSharing] = useState(false);
  const [activeTab, setActiveTab] = useState('video'); // video, whiteboard, chat
  const socketRef = useRef(null);
  const peerConnectionsRef = useRef({});

  // Initialize WebRTC and Socket
  useEffect(() => {
    initializeRoom();
    return () => {
      cleanup();
    };
  }, [roomId, user, token]);

  const initializeRoom = async () => {
    try {
      // Get local media
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });
      setLocalStream(stream);

      // Initialize Socket.IO
      const socket = io('http://localhost:5000', {
        query: { token }
      });
      socketRef.current = socket;

      socket.emit('join-room', {
        roomId,
        userId: user.id,
        displayName: user.displayName,
        token
      });

      socket.on('room-participants', (data) => {
        setParticipants(data.participants.filter(id => id !== user.id));
        // Initiate WebRTC with each participant
        data.participants.forEach(participantId => {
          if (participantId !== user.id) {
            createPeerConnection(participantId, stream, true);
          }
        });
      });

      socket.on('user-joined', (data) => {
        setParticipants(prev => [...prev, data.userId]);
        createPeerConnection(data.userId, stream, true);
      });

      socket.on('user-left', (data) => {
        setParticipants(prev => prev.filter(id => id !== data.userId));
        closePeerConnection(data.userId);
      });

      socket.on('webrtc-offer', async (data) => {
        const peerConnection = createPeerConnection(
          data.fromUserId,
          stream,
          false
        );
        await peerConnection.setRemoteDescription(
          new RTCSessionDescription(data.offer)
        );
        const answer = await peerConnection.createAnswer();
        await peerConnection.setLocalDescription(answer);
        socket.emit('webrtc-answer', {
          toUserId: data.fromUserId,
          answer,
          fromUserId: user.id
        });
      });

      socket.on('webrtc-answer', async (data) => {
        const peerConnection = peerConnectionsRef.current[data.fromUserId];
        if (peerConnection) {
          await peerConnection.setRemoteDescription(
            new RTCSessionDescription(data.answer)
          );
        }
      });

      socket.on('ice-candidate', async (data) => {
        const peerConnection = peerConnectionsRef.current[data.fromUserId];
        if (peerConnection && data.candidate) {
          try {
            await peerConnection.addIceCandidate(new RTCIceCandidate(data.candidate));
          } catch (error) {
            console.error('Error adding ICE candidate:', error);
          }
        }
      });

      socket.on('chat-message', (data) => {
        setMessages(prev => [...prev, data]);
      });

      socket.on('whiteboard-draw', (data) => {
        // Handle remote whiteboard drawing
      });
    } catch (error) {
      console.error('Failed to initialize room:', error);
      alert('Failed to access camera/microphone');
      navigate('/dashboard');
    }
  };

  const createPeerConnection = (peerId, stream, initiator) => {
    if (peerConnectionsRef.current[peerId]) {
      return peerConnectionsRef.current[peerId];
    }

    const peerConnection = new RTCPeerConnection({
      iceServers: [
        { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }
      ]
    });

    // Add local stream tracks
    stream.getTracks().forEach(track => {
      peerConnection.addTrack(track, stream);
    });

    // Handle remote stream
    peerConnection.ontrack = (event) => {
      console.log('Received remote track');
      setRemoteStreams(prev => ({
        ...prev,
        [peerId]: event.streams[0]
      }));
    };

    // Handle ICE candidates
    peerConnection.onicecandidate = (event) => {
      if (event.candidate) {
        socketRef.current.emit('ice-candidate', {
          toUserId: peerId,
          candidate: event.candidate,
          fromUserId: user.id
        });
      }
    };

    peerConnectionsRef.current[peerId] = peerConnection;

    // Create offer if initiator
    if (initiator) {
      peerConnection.createOffer().then(offer => {
        peerConnection.setLocalDescription(offer);
        socketRef.current.emit('webrtc-offer', {
          toUserId: peerId,
          offer,
          fromUserId: user.id
        });
      });
    }

    return peerConnection;
  };

  const closePeerConnection = (peerId) => {
    const peerConnection = peerConnectionsRef.current[peerId];
    if (peerConnection) {
      peerConnection.close();
      delete peerConnectionsRef.current[peerId];
    }
    setRemoteStreams(prev => {
      const updated = { ...prev };
      delete updated[peerId];
      return updated;
    });
  };

  const toggleVideo = () => {
    if (localStream) {
      localStream.getVideoTracks().forEach(track => {
        track.enabled = !track.enabled;
      });
      setVideoEnabled(!videoEnabled);
    }
  };

  const toggleAudio = () => {
    if (localStream) {
      localStream.getAudioTracks().forEach(track => {
        track.enabled = !track.enabled;
      });
      setAudioEnabled(!audioEnabled);
    }
  };

  const toggleScreenShare = async () => {
    if (!screenSharing) {
      try {
        const screenStream = await navigator.mediaDevices.getDisplayMedia({
          video: { cursor: 'always' }
        });
        // Replace video tracks with screen share
        const screenTrack = screenStream.getVideoTracks()[0];
        const sender = Object.values(peerConnectionsRef.current)[0]
          ?.getSenders()
          .find(s => s.track?.kind === 'video');
        if (sender) {
          await sender.replaceTrack(screenTrack);
        }
        setScreenSharing(true);
        socketRef.current.emit('screen-share-start');

        screenTrack.onended = () => {
          stopScreenShare();
        };
      } catch (error) {
        console.error('Screen share error:', error);
      }
    } else {
      stopScreenShare();
    }
  };

  const stopScreenShare = async () => {
    try {
      const sender = Object.values(peerConnectionsRef.current)[0]
        ?.getSenders()
        .find(s => s.track?.kind === 'video');
      if (sender && localStream) {
        const videoTrack = localStream.getVideoTracks()[0];
        await sender.replaceTrack(videoTrack);
      }
      setScreenSharing(false);
      socketRef.current.emit('screen-share-stop');
    } catch (error) {
      console.error('Error stopping screen share:', error);
    }
  };

  const shareFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      socketRef.current.emit('file-share', {
        fileName: file.name,
        fileData: e.target.result,
        fileType: file.type
      });
    };
    reader.readAsArrayBuffer(file);
  };

  const sendMessage = (message) => {
    socketRef.current.emit('chat-message', message);
  };

  const handleWhiteboardDraw = (data) => {
    socketRef.current.emit('whiteboard-draw', data);
  };

  const handleWhiteboardClear = () => {
    socketRef.current.emit('whiteboard-clear');
  };

  const endCall = () => {
    cleanup();
    navigate('/dashboard');
  };

  const cleanup = () => {
    // Stop local stream
    if (localStream) {
      localStream.getTracks().forEach(track => track.stop());
    }

    // Close all peer connections
    Object.values(peerConnectionsRef.current).forEach(pc => pc.close());

    // Disconnect socket
    if (socketRef.current) {
      socketRef.current.emit('leave-room');
      socketRef.current.disconnect();
    }
  };

  return (
    <div className="room">
      <header className="room-header">
        <h2>Room: {roomId}</h2>
        <div className="header-info">
          <span>{participants.length + 1} participants</span>
        </div>
      </header>

      <div className="room-content">
        <div className="main-area">
          {activeTab === 'video' && (
            <VideoGrid
              localStream={localStream}
              remoteStreams={remoteStreams}
              participants={participants}
            />
          )}
          {activeTab === 'whiteboard' && (
            <Whiteboard
              onDraw={handleWhiteboardDraw}
              onClear={handleWhiteboardClear}
            />
          )}
          {activeTab === 'chat' && (
            <ChatPanel
              messages={messages}
              onSendMessage={sendMessage}
              participants={participants}
            />
          )}
        </div>

        <div className="sidebar">
          <ChatPanel
            messages={messages}
            onSendMessage={sendMessage}
            participants={participants}
          />
        </div>
      </div>

      <div className="controls-area">
        <div className="tab-buttons">
          <button
            className={`tab-btn ${activeTab === 'video' ? 'active' : ''}`}
            onClick={() => setActiveTab('video')}
          >
            Video
          </button>
          <button
            className={`tab-btn ${activeTab === 'whiteboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('whiteboard')}
          >
            Whiteboard
          </button>
        </div>

        <Controls
          onToggleVideo={toggleVideo}
          onToggleAudio={toggleAudio}
          onScreenShare={toggleScreenShare}
          onShareFile={shareFile}
          onEndCall={endCall}
          videoEnabled={videoEnabled}
          audioEnabled={audioEnabled}
          screenSharing={screenSharing}
        />
      </div>
    </div>
  );
}

export default Room;
