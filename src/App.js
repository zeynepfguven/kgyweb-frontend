import React from 'react';
import HomePage from './pages/HomePage';
import { ChatbotProvider } from './context/ChatbotContext'; 
import Chatbot from './components/Chatbot'; 

function App() {
  return (
    <ChatbotProvider>
      <Chatbot/>
      <HomePage />
    </ChatbotProvider>
  );
}

export default App; 