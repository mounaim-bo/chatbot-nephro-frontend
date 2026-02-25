import React, { useState } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input) return;

    const userMsg = { sender: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
console.log("API KEY :", process.env.GEMINI_API_KEY);
    const response = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: input })
    });

    const data = await response.json();

    const botMsg = { sender: "bot", text: data.reply };
    setMessages(prev => [...prev, botMsg]);

    setInput("");
  };

  return (
    <div style={{ width: "500px", margin: "50px auto", fontFamily: "Arial" }}>
      <h2>Chatbot Néphrologie</h2>

      <div style={{
        border: "1px solid #ccc",
        height: "350px",
        overflowY: "auto",
        padding: "10px",
        marginBottom: "10px"
      }}>
        {messages.map((msg, index) => (
          <div key={index} style={{
            textAlign: msg.sender === "user" ? "right" : "left",
            margin: "8px 0"
          }}>
            <strong>{msg.sender === "user" ? "Vous" : "Bot"} :</strong> {msg.text}
          </div>
        ))}
      </div>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Posez une question en néphrologie..."
        style={{ width: "75%", padding: "8px" }}
      />
      <button onClick={sendMessage} style={{ padding: "8px 15px" }}>
        Envoyer
      </button>

      <p style={{ fontSize: "12px", marginTop: "15px", color: "gray" }}>
        ⚠️ Ce chatbot fournit des informations générales et ne remplace pas un avis médical.
      </p>
    </div>
  );
}

export default App;