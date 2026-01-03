import React, { useState, useRef, useEffect } from "react";
import Message from "./Message";

function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! How can I assist you today?" },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    // Add User Message
    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      
      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input }),
      });

      const data = await response.json();

      if (data.answer) {
       
        setMessages((prev) => [...prev, { sender: "bot", text: data.answer }]);
      } else {
        throw new Error(data.error || "No response");
      }
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Error: Could not reach the server." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div style={{
        background: "white", width: "320px", height: "500px",
        borderRadius: "30px", display: "flex", flexDirection: "column",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)", overflow: "hidden",
    }}>
      {/* Header */}
      <div style={{ background: "#326CE2", color: "white", padding: "15px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: "bold" }}>
        ICE Assistant
        <button onClick={onClose} style={{ background: "transparent", border: "none", color: "white", fontSize: "18px", cursor: "pointer" }}>×</button>
      </div>

      {/* Messages Area */}
      <div style={{ flex: 1, padding: "15px", overflowY: "auto", background: "#F3F4F6", display: "flex", flexDirection: "column" }}>
        {messages.map((msg, i) => (
          <Message key={i} sender={msg.sender} text={msg.text} />
        ))}
        
        {/*  Simple Loading State */}
        {loading && (
          <div style={{ padding: "10px", color: "#666", fontSize: "12px" }}>
            ICE Assistant is thinking...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div style={{ display: "flex", padding: "10px 15px", borderTop: "1px solid #ddd", background: "#f9f9f9" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type a message..."
          style={{ flex: 1, padding: "10px 15px", borderRadius: "20px", border: "1px solid #ccc", outline: "none" }}
        />
        <button onClick={handleSend} style={{ marginLeft: "10px", padding: "10px 15px", background: "#326CE2", color: "white", border: "none", borderRadius: "20px", cursor: "pointer" }}>
          ➤
        </button>
      </div>
    </div>
  );
}

export default ChatWindow;




