import Message from "./Message";
import { useState } from "react";

export default function Chat({ chatRoom, closeChat, messages, sendMessage }) {
  const [message, setMessage] = useState("");

  const onSendMessage = () => {
    if (message.trim() === "") return;
    sendMessage(message);
    setMessage("");
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>Room: {chatRoom}</h1>
        <button onClick={closeChat}>✖</button>
      </div>

      <div className="messages-container">
        {messages.map((messageInfo, index) => (
          <Message messageInfo={messageInfo} key={index} />
        ))}
      </div>

      <div className="input-container">
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={onSendMessage}>Send</button>
      </div>
    </div>
  );
}
