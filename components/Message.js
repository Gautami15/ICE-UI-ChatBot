import React from "react";

function Message({ sender, text }) {
  const isUser = sender === "user";
  return (
    <div style={{
      display: "flex",
      justifyContent: isUser ? "flex-end" : "flex-start",
      marginBottom: "8px"
    }}>
      <div style={{
        background: isUser ? "#326CE2" : "#E5E7EB",
        color: isUser ? "white" : "black",
        padding: "10px 15px",
        borderRadius: "20px",
        maxWidth: "70%",
        wordWrap: "break-word"
      }}>
        {text}
      </div>
    </div>
  );
}

export default Message;


