import React from "react";

function WelcomePage({ onStart }) {
  return (
    <div style={{
     
      width: "320px",
      height: "500px",
      
      
      borderRadius: "30px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
      
      
      boxSizing: "border-box", 
      overflow: "hidden",

      /* 4. ALIGNMENT & THEME */
      background: "#326CE2",
      color: "white",
      padding: "40px 20px",
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      
      
      margin: "0 auto", 
      position: "relative"
    }}>
      {}
      <style>{`body { margin: 0; display: flex; justify-content: center; align-items: center; height: 100vh; }`}</style>

      <h2 style={{ fontSize: "24px", margin: "0 0 10px 0" }}>Hello, I’m ICE Assistant</h2>
      <p style={{ fontSize: "16px", margin: "0", opacity: 0.9 }}>How can I help you?</p>
      
      <button onClick={onStart} style={{
        marginTop: "30px",
        padding: "12px 35px",
        background: "white",
        color: "#326CE2",
        fontWeight: "bold",
        border: "none",
        borderRadius: "25px",
        cursor: "pointer",
        fontSize: "15px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
      }}>
        I want to know
      </button>
    </div>
  );
}

export default WelcomePage;