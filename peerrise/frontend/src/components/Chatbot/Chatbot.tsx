import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import './Chatbot.css';

interface ChatMessage {
  id: string;
  text: string;
  user: boolean; // true = user, false = bot
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Add initial greeting if empty
    if (isOpen && messages.length === 0) {
      setMessages([
        { id: Date.now().toString(), text: `Hi ${user?.firstName || ''}! I'm the PeerRise AI Assistant. How can I help you today?`, user: false }
      ]);
    }
  }, [isOpen, messages.length, user]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: input,
      user: true,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      // Send message, history, and role to backend API
      const history = messages.map(m => ({ text: m.text, user: m.user }));
      
      const res = await api.post('/chat', {
        message: userMessage.text,
        history,
        role: user?.role || 'LEARNER'
      });

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: res.data.reply,
        user: false,
      };

      setMessages(prev => {
        // Keep only last 10 messages (including the new pair) to save memory/tokens
        const updated = [...prev, botMessage];
        if (updated.length > 20) return updated.slice(updated.length - 20); // 10 pairs
        return updated;
      });
    } catch (err) {
      console.error('Chat error', err);
      setMessages(prev => [...prev, { id: Date.now().toString(), text: 'Sorry, I encountered an error connecting to the AI. Please try again later.', user: false }]);
    } finally {
      setIsTyping(false);
    }
  };

  // Only show chatbot if user is logged in
  if (!user) return null;

  return (
    <div className="chatbot-container">
      {isOpen && (
        <div className="chat-panel">
          <div className="chat-header">
            <h3>
              <span className="chat-header-status"></span>
              PeerRise AI Mentoring
            </h3>
            <button className="close-chat" onClick={() => setIsOpen(false)}>×</button>
          </div>
          
          <div className="chat-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`message ${msg.user ? 'user' : 'bot'}`}>
                {msg.text}
              </div>
            ))}
            {isTyping && (
              <div className="chat-typing">AI is thinking...</div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-input-area" onSubmit={handleSend}>
            <input 
              type="text" 
              placeholder="Ask anything..." 
              value={input}
              onChange={e => setInput(e.target.value)}
              disabled={isTyping}
            />
            <button type="submit" disabled={isTyping || !input.trim()}>Send</button>
          </form>
        </div>
      )}

      {!isOpen && (
        <button 
          className="chat-bubble-button" 
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Chat"
        >
          ✨
        </button>
      )}
    </div>
  );
};

export default Chatbot;
