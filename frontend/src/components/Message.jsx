export default function Message({ messageInfo }) {
  const currentUser = localStorage.getItem("userName"); 
  const isMe = messageInfo.userName === currentUser;

  return (
    <div className={`message ${isMe ? "me" : ""}`}>
      <span>{messageInfo.userName}</span>
      <div>{messageInfo.message}</div>
    </div>
  );
}
