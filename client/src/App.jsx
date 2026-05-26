import { useState, useEffect } from "react";
import { io } from "socket.io-client";
import "./App.css";

const socket = io("http://localhost:3000/");

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("connect", () => {
      console.log("connected to server");
    });
    socket.on("message", (msg) => {
      console.log("Received", msg);
      setMessages((messages) => [...messages, msg]);
    });
  }, []);

  const sendMessage = () => {
    socket.emit("message", message);
  };
  return (
    <>
      <h1>Socket Demo</h1>
      <div>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
      <div>
        <h2>Messages</h2>
        {messages.map((msg, idx) => (
          <div key={idx}>{msg}</div>
        ))}
      </div>
    </>
  );
}

export default App;
