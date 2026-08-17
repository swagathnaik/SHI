import React, { useEffect, useState } from "react";
import { apiChatAnalysis } from "../api";

const ChatAnalysis = () => {
  const [chats, setChats] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await apiChatAnalysis();
      setChats(data);
    }
    fetchData();
  }, []);

  return (
    <div>
      <h2>Chat Analysis</h2>
      <ul>
        {chats.map((chat, idx) => (
          <li key={idx}>
            <div><strong>{chat.user}:</strong> {chat.message}</div>
            <div>Type: {chat.type} | Sentiment: {chat.sentiment}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChatAnalysis;
