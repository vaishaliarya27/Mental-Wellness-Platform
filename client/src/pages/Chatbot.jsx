import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { assets } from "../assets/assets";

function Chatbot() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        100
      )}px`;
    }
  }, [question]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  async function generateAnswer(e) {
    e.preventDefault();
    if (!question.trim()) return;

    const newMessages = [...messages, { sender: "user", text: question }];
    setMessages(newMessages);
    setQuestion("");

    try {
      const response = await axios({
        url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyDM0a2-qCh_vNU_GCETTbkU7c1HvWsGhY4",
        method: "post",
        headers: { "Content-Type": "application/json" },
        data: {
          contents: [
            {
              parts: [{ text: question }],
            },
          ],
        },
      });

      const aiText =
        response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "I'm here for you.<3";

      setMessages((prev) => [...prev, { sender: "bot", text: aiText }]);
    } catch (error) {
      console.error(error.response ? error.response.data : error.message);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Sorry, I'm having trouble right now." },
      ]);
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      generateAnswer(e);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar />
      </div>

      <div
        className="flex-1 bg-cover bg-center pt-20 px-4 pb-4 mt-16"
        style={{ backgroundImage: `url(${assets.cloudss})` }}
      >
        <div className="max-w-md mx-auto">
          <div className="border border-amber-950 rounded-2xl flex flex-col h-[calc(100vh-180px)] shadow-md bg-rose-200 font-playfair">
            <div className="p-3 bg-rose-300 text-black rounded-t-2xl text-center">
              <h2 className="m-0 text-lg">Nirva Bot</h2>
              <p className="mt-1 text-xs opacity-90">
                I'm here to listen and comfort you, always.
              </p>
            </div>

            <div className="flex-1 p-3 overflow-y-auto">
              {messages.length === 0 ? (
                <div className="flex justify-center items-center h-full text-gray-500 text-center px-4">
                  <p>
                    Share your thoughts with me. I'm here to help and listen.
                  </p>
                </div>
              ) : (
                messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex mb-3 ${
                      msg.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`p-2 px-3 rounded-[18px] max-w-[85%] leading-[1.4] shadow-sm text-gray-800 text-sm ${
                        msg.sender === "user"
                          ? "bg-orange-200"
                          : "bg-orange-100"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={generateAnswer}
              className="p-2 border-t border-gray-300 bg-gray-50 rounded-b-2xl"
            >
              <div className="flex items-end">
                <textarea
                  ref={textareaRef}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={handleKeyPress}
                  rows={1}
                  placeholder="Share your thoughts..."
                  className="flex-1 resize-none border-none outline-none p-2 rounded-xl bg-gray-200 text-sm"
                />
                <button
                  type="submit"
                  disabled={!question.trim()}
                  className="ml-2 bg-rose-950 text-white p-2 rounded-full w-10 h-10 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ➤
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="flex justify-center mt-4">
          <img src={assets.robo} alt="Robo Assistant" className="h-32 w-auto" />
        </div>
      </div>

      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}

export default Chatbot;
