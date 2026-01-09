import React, { useRef } from 'react';
import './Controls.css';

export const Controls = ({
  onToggleVideo,
  onToggleAudio,
  onScreenShare,
  onShareFile,
  onEndCall,
  videoEnabled = true,
  audioEnabled = true,
  screenSharing = false
}) => {
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      onShareFile(file);
    }
  };

  return (
    <div className="controls">
      <button
        className={`control-btn ${!videoEnabled ? 'disabled' : ''}`}
        onClick={onToggleVideo}
        title="Toggle video"
      >
        📹
      </button>

      <button
        className={`control-btn ${!audioEnabled ? 'disabled' : ''}`}
        onClick={onToggleAudio}
        title="Toggle audio"
      >
        🎤
      </button>

      <button
        className={`control-btn ${screenSharing ? 'active' : ''}`}
        onClick={onScreenShare}
        title="Share screen"
      >
        🖥️
      </button>

      <button
        className="control-btn"
        onClick={() => fileInputRef.current?.click()}
        title="Share file"
      >
        📄
      </button>
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />

      <button
        className="control-btn end-call"
        onClick={onEndCall}
        title="End call"
      >
        ☎️
      </button>
    </div>
  );
};
