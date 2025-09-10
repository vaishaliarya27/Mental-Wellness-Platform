import React, { useState, useEffect, useRef } from "react";
import CalendarHeatmap from "react-calendar-heatmap";
import "react-calendar-heatmap/dist/styles.css";
import { Tooltip as ReactTooltip } from "react-tooltip";
import { FaMicrophone, FaMicrophoneSlash, FaTrash, FaEdit } from "react-icons/fa";
import "react-tooltip/dist/react-tooltip.css";
import Footer from "../components/Footer";
import { assets } from "../assets/assets";

const Journal = () => {
  const [mood, setMood] = useState(null);
  const [entry, setEntry] = useState("");
  const [wordCount, setWordCount] = useState(0);
  const [history, setHistory] = useState([]);
  const [listening, setListening] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  const recognitionRef = useRef(null);

  // Mood presets
  const moods = [
    { id: "happy", label: "Happy 😊", bg: "bg-yellow-100", text: "text-yellow-800" },
    { id: "sad", label: "Sad 😔", bg: "bg-blue-100", text: "text-blue-800" },
    { id: "stressed", label: "Stressed 😫", bg: "bg-red-100", text: "text-red-800" },
    { id: "grateful", label: "Grateful 🙏", bg: "bg-green-100", text: "text-green-800" },
    { id: "calm", label: "Calm 🌸", bg: "bg-purple-100", text: "text-purple-800" },
  ];

  // Load saved data
  useEffect(() => {
    const savedEntry = localStorage.getItem("journalEntry");
    const savedHistory = localStorage.getItem("journalHistory");
    if (savedEntry) setEntry(savedEntry);
    if (savedHistory) setHistory(JSON.parse(savedHistory));
  }, []);

  // Auto-save + word count
  useEffect(() => {
    localStorage.setItem("journalEntry", entry);
    setWordCount(entry.trim().split(/\s+/).filter(Boolean).length);
  }, [entry]);

  // Save journal entry
  const saveEntry = () => {
    if (!entry.trim()) return alert("Write or speak something first 😊");
    
    const newRecord = {
      id: Date.now(), // Add unique ID for each entry
      mood: mood ? mood.label : "Unspecified",
      text: entry,
      date: new Date().toISOString().split("T")[0],
      timestamp: new Date().toISOString(),
    };
    
    let updatedHistory;
    
    if (editingId) {
      // Update existing entry
      updatedHistory = history.map(item => 
        item.id === editingId ? newRecord : item
      );
      setEditingId(null);
    } else {
      // Add new entry
      updatedHistory = [...history, newRecord];
    }
    
    setHistory(updatedHistory);
    localStorage.setItem("journalHistory", JSON.stringify(updatedHistory));
    setEntry("");
    setMood(null);
  };

  // Edit journal entry
  const editEntry = (id) => {
    const entryToEdit = history.find(item => item.id === id);
    if (entryToEdit) {
      setEntry(entryToEdit.text);
      setMood(moods.find(m => m.label === entryToEdit.mood) || null);
      setEditingId(id);
      
      // Scroll to textarea
      document.querySelector('textarea')?.focus();
    }
  };

  // Delete journal entry
  const deleteEntry = (id) => {
    const updatedHistory = history.filter(item => item.id !== id);
    setHistory(updatedHistory);
    localStorage.setItem("journalHistory", JSON.stringify(updatedHistory));
    setShowDeleteConfirm(null);
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setEntry("");
    setMood(null);
  };

  // 🎤 Start / Stop Voice Recording
  const toggleListening = () => {
    if (!recognitionRef.current) {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
        alert("Sorry, your browser does not support speech recognition.");
        return;
      }
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = "en-US";

      recognitionRef.current.onresult = (event) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            transcript += event.results[i][0].transcript;
          }
        }
        setEntry((prev) => prev + transcript);
      };

      recognitionRef.current.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        setListening(false);
      };

      recognitionRef.current.onend = () => {
        setListening(false);
      };
    }

    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
    } else {
      recognitionRef.current.start();
      setListening(true);
    }
  };

  // Prepare data for heatmap
  const getHeatmapData = () => {
    const dataMap = {};
    
    // Count entries per date
    history.forEach((h) => {
      if (dataMap[h.date]) {
        dataMap[h.date].count += 1;
      } else {
        dataMap[h.date] = {
          date: h.date,
          count: 1,
          mood: h.mood
        };
      }
    });
    
    return Object.values(dataMap);
  };

  const heatmapData = getHeatmapData();

  return (
    <div
  className="min-h-screen py-8 px-4 bg-cover bg-center"
  style={{ backgroundImage: `url(${assets.pinkbg})` }}
>
      <div className={`max-w-3xl mx-auto p-6 rounded-2xl shadow-md font-playfair transition-all duration-500 ${
        mood ? mood.bg : "bg-white"
      } ${mood ? mood.text : "text-gray-800"}`}>
        {/* Header */}
        <h2 className="text-2xl font-bold text-center mb-2">Nirva Journal ✍️</h2>
        <p className="text-center mb-6">Express yourself by writing or speaking. 🌱</p>

        {/* Mood Selector */}
        <div className="flex flex-wrap gap-2 justify-center mb-4">
          {moods.map((m) => (
            <button
              key={m.id}
              onClick={() => setMood(m)}
              className={`px-4 py-2 rounded-full shadow-sm transition ${
                mood?.id === m.id ? "ring-2 ring-indigo-500 scale-105" : "opacity-80 hover:opacity-100"
              } ${m.bg} ${m.text}`}
            >
              {m.label}
            </button>
          ))}
        </div>
        

        {/* Journal Textarea + Microphone */}
        <div className="relative mb-4">
          <textarea
            value={entry}
            onChange={(e) => setEntry(e.target.value)}
            placeholder="Start writing or use the microphone..."
            className="w-full p-4 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm h-40 resize-none"
          />
          <button
            onClick={toggleListening}
            className={`absolute bottom-3 right-3 p-3 rounded-full shadow-md transition ${
              listening ? "bg-red-500 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            {listening ? <FaMicrophoneSlash /> : <FaMicrophone />}
          </button>
        </div>

        {/* Footer Options */}
        <div className="flex justify-between items-center mt-4 text-sm">
          <span>📝 Word count: {wordCount}</span>
          <div className="flex gap-2">
            {editingId && (
              <button
                onClick={cancelEdit}
                className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
              >
                Cancel
              </button>
            )}
            <button
              onClick={saveEntry}
              className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition"
            >
              {editingId ? "Update Entry" : "Save Entry"}
            </button>
          </div>
        </div>

        {/* Heatmap Section */}
        {history.length > 0 && (
          <div className="mt-8">
            <h3 className="font-semibold mb-3 text-center">📊 Your Journaling Streak</h3>
            <div className="overflow-x-auto">
              <CalendarHeatmap
                startDate={new Date(new Date().setFullYear(new Date().getFullYear() - 1))}
                endDate={new Date()}
                values={heatmapData}
                classForValue={(value) => {
                  if (!value) return "color-empty";
                  return `color-scale-${Math.min(value.count, 4)}`;
                }}
                tooltipDataAttrs={(value) => {
                  if (!value || !value.date) return {};
                  return {
                    'data-tooltip-id': "heatmap-tooltip",
                    'data-tooltip-content': `${value.date}: ${value.count} entry/entries (${value.mood})`
                  };
                }}
              />
              <ReactTooltip id="heatmap-tooltip" />
            </div>
            <div className="flex justify-center mt-2 text-xs text-gray-500">
              <span className="mr-4">Less</span>
              <span className="color-scale-0 inline-block w-4 h-4 mr-1"></span>
              <span className="color-scale-1 inline-block w-4 h-4 mr-1"></span>
              <span className="color-scale-2 inline-block w-4 h-4 mr-1"></span>
              <span className="color-scale-3 inline-block w-4 h-4 mr-1"></span>
              <span className="color-scale-4 inline-block w-4 h-4 mr-1"></span>
              <span className="ml-4">More</span>
            </div>
          </div>
        )}

        {/* History Section */}
        {history.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold mb-2 text-center">📖 Past Entries</h3>
            <ul className="space-y-2 max-h-48 overflow-y-auto">
              {history.slice().reverse().map((h) => (
                <li key={h.id} className="p-3 rounded-lg bg-white shadow-sm relative group">
                  <p className="text-gray-800 pr-8">
                    <strong>{h.mood}</strong> — {h.text}
                  </p>
                  <p className="text-xs text-gray-500">{h.date}</p>
                  
                  {/* Edit/Delete Buttons */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                    <button
                      onClick={() => editEntry(h.id)}
                      className="p-1 text-blue-500 hover:text-blue-700"
                      title="Edit entry"
                    >
                      <FaEdit size={14} />
                    </button>
                    <button
                      onClick={() => setShowDeleteConfirm(h.id)}
                      className="p-1 text-red-500 hover:text-red-700"
                      title="Delete entry"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                  
                  {/* Delete Confirmation Dialog */}
                  {showDeleteConfirm === h.id && (
                    <div className="absolute inset-0 bg-white bg-opacity-95 rounded-lg flex items-center justify-center flex-col p-4">
                      <p className="text-center mb-3">Are you sure you want to delete this entry?</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setShowDeleteConfirm(null)}
                          className="px-3 py-1 bg-gray-300 rounded"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => deleteEntry(h.id)}
                          className="px-3 py-1 bg-red-500 text-white rounded"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {history.length === 0 && (
          <div className="text-center mt-8 text-gray-500">
            <p>No journal entries yet. Start by writing or speaking your thoughts!</p>
          </div>
        )}
      </div>
      <div className="mt-12">
        <Footer/>
      </div>
    </div>
  );
};

export default Journal;