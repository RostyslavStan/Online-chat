import { useState } from 'react'
import './App.css'
import WaitingRoom from './components/WaitingRoom'
import Chat from './components/Chat';
import * as signalR from "@microsoft/signalr";
const { HubConnectionBuilder } = signalR;

function App() {
  const [connection, setConnection] = useState(null);
  const [chatRoom, setChatRoom] = useState("");
  const [messages, setMessages] = useState([]);

  const joinChat = async (userName, chatRoom) => {
    var connection = new HubConnectionBuilder()
      .withUrl("http://localhost:5132/chat")
      .withAutomaticReconnect()
      .build();

      connection.on("ReceiveMessage", (userName, message) => {
        setMessages(messages => [...messages, {userName, message}]);
      })
      try{
        await connection.start();
        await connection.invoke("JoinChat", {userName, chatRoom});

        setConnection(connection);
        setChatRoom(chatRoom);
      }
        catch(e){
          console.log("Connection failed: ", e);
        }
  }

  const closeChat = async () => {
      await connection.stop();
      setConnection(null);
  }

  const sendMessage = async (message) => {
      await connection.invoke("SendMessage", message);
  }

  return (
    <>
      {connection ? <Chat chatRoom={chatRoom} closeChat={closeChat} messages={messages} sendMessage={sendMessage}/> : <WaitingRoom joinChat={joinChat}/>}
    </>
  )
}

export default App
