import { useState } from "react";

export default function WaitingRoom({ joinChat }) {
  const [userName, setUserName] = useState("");
  const [chatRoom, setChatRoom] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    if (!userName || !chatRoom) return;
    localStorage.setItem("userName", userName);
    joinChat(userName, chatRoom);
  };

  return (
    <form onSubmit={onSubmit}>
      <h1>Online Chat</h1>
      <input
        type="text"
        placeholder="Name"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Chat Room"
        value={chatRoom}
        onChange={(e) => setChatRoom(e.target.value)}
      />
      <button type="submit">Join</button>
    </form>
  );
}
