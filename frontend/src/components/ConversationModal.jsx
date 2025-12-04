import React, { useState, useRef, useEffect } from 'react';

const ConversationModal = ({ topic, onClose }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState(null);
  const [recordingStatus, setRecordingStatus] = useState('idle');
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  useEffect(() => {
    // Reset state when topic changes
    setIsRecording(false);
    setAudioURL(null);
    setRecordingStatus('idle');
  }, [topic]);

  const testMicrophone = async () => {
    try {
      setRecordingStatus('testing');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setRecordingStatus('ready');
      stream.getTracks().forEach(track => track.stop());
      setTimeout(() => {
        setRecordingStatus('idle');
      }, 2000);
    } catch (error) {
      console.error('Microphone test failed:', error);
      alert(`Microphone Test Failed\n\nError: ${error.name}\n\nPlease check your microphone settings.`);
      setRecordingStatus('idle');
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        }
      });

      chunksRef.current = [];
      mediaRecorderRef.current = new MediaRecorder(stream);

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioURL(url);
        setRecordingStatus('ready');
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingStatus('recording');
    } catch (error) {
      console.error('Recording failed:', error);
      alert('Microphone access failed. Please check your microphone settings.\n\nTip: Try the "Test Microphone" button first!');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const playRecording = () => {
    if (audioURL) {
      const audio = new Audio(audioURL);
      audio.play().catch(error => {
        console.error('Playback failed:', error);
        alert('Could not play recording. Please try recording again.');
      });
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target.className === 'modal') {
      if (isRecording) {
        stopRecording();
      }
      onClose();
    }
  };

  return (
    <div className="modal" onClick={handleOverlayClick}>
      <div className="modal-content">
        <div className="modal-header">
          <h2>{topic.title}</h2>
          <span className="close" onClick={onClose}>&times;</span>
        </div>
        <div className="modal-body">
          <h3>📖 Sample Answer:</h3>
          <div className="sample-answer">
            <p style={{ lineHeight: '1.6', fontSize: '1.1rem' }}>{topic.sample}</p>
          </div>

          <h3>❓ Practice Questions:</h3>
          <div className="questions-list">
            <ul>
              {topic.questions.map((q, index) => (
                <li key={index}>{q}</li>
              ))}
            </ul>
          </div>

          <div className="recording-section">
            <h4>🎤 Voice Practice</h4>
            <p>Record yourself answering the questions above in Luxembourgish:</p>

            <div className="recording-controls">
              <button
                className="record-btn"
                onClick={testMicrophone}
                style={{ background: '#3498db' }}
              >
                🔧 Test Microphone
              </button>
              <button
                className={`record-btn ${isRecording ? 'recording' : ''}`}
                onClick={toggleRecording}
              >
                {isRecording ? '⏹️ Stop Recording' : '🎤 Start Recording'}
              </button>
              <button
                className="play-btn"
                onClick={playRecording}
                disabled={!audioURL}
              >
                ▶️ Play Recording
              </button>
              <span className={`recording-status ${recordingStatus}`}>
                {recordingStatus === 'recording' && '🔴 Recording...'}
                {recordingStatus === 'ready' && '✅ Recording Ready'}
                {recordingStatus === 'testing' && '⏳ Testing...'}
                {recordingStatus === 'idle' && '⭕ No Recording'}
              </span>
            </div>

            <div style={{ marginTop: '15px', padding: '15px', background: '#f0f8ff', borderRadius: '8px', fontSize: '0.9rem' }}>
              <strong>💡 Recording Tips:</strong>
              <ul style={{ margin: '8px 0 0 20px' }}>
                <li>Speak clearly at normal pace</li>
                <li>Answer completely, give examples</li>
                <li>Use phrases like "Normalerweis...", "Ech mengen..."</li>
                <li>Practice multiple times for better fluency</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversationModal;
