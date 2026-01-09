# WebRTC Implementation Guide

## Overview
WebRTC enables peer-to-peer communication in VidCon. This document explains the architecture and flow.

## Architecture

```
┌─────────────┐                          ┌─────────────┐
│   Browser A │                          │   Browser B │
│             │                          │             │
│  RTCPeer ◄──┼─────── Media Streams ────┼──► RTCPeer  │
│ Connection  │       (SRTP encrypted)   │ Connection  │
└──────┬──────┘                          └──────┬──────┘
       │                                        │
       │         Socket.io Signaling           │
       │    (SDP Offers/Answers/ICE)           │
       └────────────────────────────────────────┘
                       
                    TURN/STUN Servers
                    (NAT Traversal)
```

## SDP Exchange Process

### 1. Offer Generation
```javascript
const offer = await peerConnection.createOffer();
await peerConnection.setLocalDescription(offer);
// Send offer to remote peer via Socket.io
```

### 2. Answer Generation
```javascript
await peerConnection.setRemoteDescription(new RTCSessionDescription(offer));
const answer = await peerConnection.createAnswer();
await peerConnection.setLocalDescription(answer);
// Send answer back via Socket.io
```

### 3. ICE Candidate Exchange
```javascript
peerConnection.onicecandidate = (event) => {
  if (event.candidate) {
    // Send ICE candidate to remote peer
    socket.emit('ice-candidate', event.candidate);
  }
};

socket.on('ice-candidate', (candidate) => {
  peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
});
```

## Media Stream Handling

### Getting User Media
```javascript
const stream = await navigator.mediaDevices.getUserMedia({
  video: {
    width: { ideal: 1280 },
    height: { ideal: 720 }
  },
  audio: {
    echoCancellation: true,
    noiseSuppression: true
  }
});
```

### Adding Tracks to Peer Connection
```javascript
stream.getTracks().forEach(track => {
  peerConnection.addTrack(track, stream);
});
```

### Receiving Remote Tracks
```javascript
peerConnection.ontrack = (event) => {
  // event.streams[0] contains remote media stream
  remoteVideo.srcObject = event.streams[0];
};
```

## Screen Sharing

```javascript
const screenStream = await navigator.mediaDevices.getDisplayMedia({
  video: { cursor: 'always' }
});

// Replace video track
const screenTrack = screenStream.getVideoTracks()[0];
const sender = peerConnection.getSenders()
  .find(s => s.track?.kind === 'video');
await sender.replaceTrack(screenTrack);
```

## STUN/TURN Configuration

### STUN Servers (Public IP discovery)
```javascript
const config = {
  iceServers: [
    { urls: ['stun:stun.l.google.com:19302'] }
  ]
};
```

### TURN Servers (Relay for blocked connections)
```javascript
const config = {
  iceServers: [
    {
      urls: 'turn:turnserver.example.com',
      username: 'user',
      credential: 'pass'
    }
  ]
};
```

## Bandwidth Optimization

```javascript
// Limit video codec
const constraint = {
  video: {
    width: { max: 640 },
    height: { max: 480 },
    frameRate: { max: 24 }
  }
};
```

## Connection States

```
stable -> connecting -> connected -> [stable/disconnected/failed]
```

Monitor connection state:
```javascript
peerConnection.onconnectionstatechange = () => {
  console.log(peerConnection.connectionState);
};
```

## Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| getUserMedia | ✓ | ✓ | ✓ | ✓ |
| RTCPeerConnection | ✓ | ✓ | ✓ | ✓ |
| getDisplayMedia | ✓ | ✓ | ✓ | ✓ |
| DataChannel | ✓ | ✓ | ✓ | ✓ |

## Testing

Use WebRTC stats API:
```javascript
peerConnection.getStats().then(report => {
  report.forEach(stats => {
    console.log(stats.type, stats); // inbound-rtp, outbound-rtp, etc
  });
});
```

## Security Considerations

- **DTLS**: Encrypts signaling
- **SRTP**: Encrypts media streams
- **Perfect Forward Secrecy**: New keys for each session
- **CORS**: Verify origin in production

---

Reference: [WebRTC MDN Docs](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API)
