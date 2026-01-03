import { useState } from "react";

export default function app() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const sendMessage = () => {
    if (!message.trim()) return;

    setReply("");

    const eventSource = new EventSource(
      `http://127.0.0.1:5000/stream?prompt=${encodeURIComponent(message)}`
    );

    eventSource.onmessage = (event) => {
      if (event.data === "[DONE]") {
        eventSource.close();
      } else {
        setReply((prev) => prev + " " + event.data);
      }
    };

    eventSource.onerror = () => {
      eventSource.close();
    };
  };

  return (
    <div style={{ padding: 16 }}>
      <div
        style={{
          minHeight: 150,
          border: "1px solid #ccc",
          padding: 10,
          marginBottom: 8,
          overflowY: "auto",
        }}
      >
        {reply || "Ask me something..."}
      </div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message"
        style={{ width: "100%", padding: 8 }}
      />

      <button onClick={sendMessage} style={{ marginTop: 8 }}>
        Send
      </button>
    </div>
  );
}
