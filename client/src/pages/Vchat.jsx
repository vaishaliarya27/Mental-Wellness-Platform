import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import { FaMicrophone, FaMicrophoneSlash, FaPaperPlane, FaSmile } from 'react-icons/fa';
import Footer from '../components/Footer';
import { assets } from '../assets/assets';

const Vchat = () => {
  const [currentView, setCurrentView] = useState('emotion-selection'); // 'emotion-selection', 'chat-room'
  const [selectedEmotion, setSelectedEmotion] = useState('');
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [roomUsers, setRoomUsers] = useState(0);
  
  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);
  const localAudioRef = useRef(null);
  const audioContextRef = useRef(null);

  const emotions = [
    { id: 'anxious', label: 'Anxious', icon: '😰', color: 'bg-yellow-100' },
    { id: 'depressed', label: 'Depressed', icon: '😔', color: 'bg-blue-100' },
    { id: 'stressed', label: 'Stressed', icon: '😫', color: 'bg-red-100' },
    { id: 'lonely', label: 'Lonely', icon: '😢', color: 'bg-purple-100' },
    { id: 'overwhelmed', label: 'Overwhelmed', icon: '😵', color: 'bg-orange-100' },
    { id: 'okay', label: 'Just Okay', icon: '😐', color: 'bg-gray-100' },
  ];

 
  useEffect(() => {
    socketRef.current = io(import.meta.env.VITE_SERVER_URL || "http://localhost:5000");

    
    socketRef.current.on('connect', () => {
      setIsConnected(true);
    });
    
    socketRef.current.on('disconnect', () => {
      setIsConnected(false);
    });
    
    socketRef.current.on('user-count', (count) => {
      setRoomUsers(count);
    });
    
    socketRef.current.on('receive-message', (message) => {
      setMessages(prev => [...prev, message]);
    });
    
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  // Scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle emotion selection
  const handleEmotionSelect = (emotion) => {
    setSelectedEmotion(emotion);
    socketRef.current.emit('join-room', emotion.id);
    setCurrentView('chat-room');
  };

  // Send text message
  const sendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() && socketRef.current) {
      const messageData = {
        text: newMessage.trim(),
        timestamp: new Date().toISOString(),
        emotion: selectedEmotion.id,
        type: 'text'
      };
      socketRef.current.emit('send-message', messageData);
      setNewMessage('');
    }
  };

  // Toggle voice chat
  const toggleVoiceChat = async () => {
    if (isVoiceActive) {
      // Stop voice chat
      if (localAudioRef.current) {
        localAudioRef.current.getTracks().forEach(track => track.stop());
      }
      if (audioContextRef.current) {
        await audioContextRef.current.close();
      }
      setIsVoiceActive(false);
      socketRef.current.emit('voice-chat', { active: false });
    } else {
      // Start voice chat
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        localAudioRef.current = stream;
        
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
        const source = audioContextRef.current.createMediaStreamSource(stream);
        const processor = audioContextRef.current.createScriptProcessor(1024, 1, 1);
        
        source.connect(processor);
        processor.connect(audioContextRef.current.destination);
        
        processor.onaudioprocess = (e) => {
          // Here you would send the audio data through the socket
          // This is a simplified version - real implementation would encode and send chunks
          if (socketRef.current) {
            const audioData = e.inputBuffer.getChannelData(0);
            socketRef.current.emit('voice-data', audioData);
          }
        };
        
        setIsVoiceActive(true);
        socketRef.current.emit('voice-chat', { active: true });
      } catch (error) {
        console.error('Error accessing microphone:', error);
        alert('Could not access your microphone. Please check permissions.');
      }
    }
  };

  // Render emotion selection screen
  const renderEmotionSelection = () => (
    <div className="bg-teal-700 rounded-xl shadow-lg p-6 max-w-md mx-auto">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <FaSmile className="text-amber-300 text-2xl" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">How are you feeling today?</h2>
        <p className="text-white mt-2">Select your current emotion to join a supportive chat room</p>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {emotions.map(emotion => (
          <button
            key={emotion.id}
            onClick={() => handleEmotionSelect(emotion)}
            className={`p-4 rounded-lg flex flex-col items-center justify-center transition-all hover:scale-105 ${emotion.color}`}
          >
            <span className="text-2xl mb-2">{emotion.icon}</span>
            <span className="font-medium">{emotion.label}</span>
          </button>
        ))}
      </div>
      
      <div className="mt-6 text-center text-sm text-white">
        <p>All chats are anonymous and moderated for safety</p>
      </div>
    </div>
  );

  // Render chat room
  const renderChatRoom = () => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden max-w-4xl mx-auto h-[80vh] flex flex-col">
      {/* Chat header */}
      <div className="bg-rose-300 text-white p-4 flex items-center justify-between">
        <div className="flex items-center">
          <button 
            onClick={() => setCurrentView('emotion-selection')}
            className="mr-3 p-1 rounded hover:bg-indigo-400 transition"
          >
            ←
          </button>
          <div>
            <h2 className="font-bold">{selectedEmotion.label} Room</h2>
            <p className="text-xs opacity-80">{roomUsers} people connected</p>
          </div>
        </div>
        <div className="flex items-center">
          <div className={`w-3 h-3 rounded-full mr-2 ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
          <span className="text-sm">{isConnected ? 'Connected' : 'Disconnected'}</span>
        </div>
      </div>
      
      {/* Messages container */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              <div className="text-4xl mb-2">👋</div>
              <p>Welcome to the {selectedEmotion.label} room!</p>
              <p className="text-sm mt-1">Start a conversation or just listen.</p>
            </div>
          ) : (
            messages.map((msg, index) => (
              <div key={index} className="flex">
                <div className="bg-white p-3 rounded-lg shadow-sm max-w-xs">
                  <p>{msg.text}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      
      {/* Input area */}
      <div className="p-4 border-t">
        <form onSubmit={sendMessage} className="flex space-x-2">
          <button
            type="button"
            onClick={toggleVoiceChat}
            className={`p-3 rounded-full ${isVoiceActive ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            {isVoiceActive ? <FaMicrophoneSlash /> : <FaMicrophone />}
          </button>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-gray-100 rounded-full px-4 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
          <button
            type="submit"
            className="bg-rose-400 text-white p-3 rounded-full w-12 h-12 flex items-center justify-center"
          >
            <FaPaperPlane />
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div
  className="min-h-screen bg-cover bg-center py-8 px-4"
  style={{ backgroundImage: `url(${assets.chatbg})` }}
>
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-950">Nirva Circle</h1>
          <p className="text-amber-700 mt-2">Talk it out. Breathe it out. You belong here.</p>
        </header>
        
        <main>
          {currentView === 'emotion-selection' ? renderEmotionSelection() : renderChatRoom()}
        </main>

      </div>
      <div className='mt-10 py-2.5 px-4'>
        <Footer/>
      </div>
    </div>
  );
};

export default Vchat;