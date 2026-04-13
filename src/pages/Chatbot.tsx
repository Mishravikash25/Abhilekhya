import React, { useState, useRef, useEffect } from 'react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Bot, Send, User, Sparkles, BookOpen } from 'lucide-react';
import './Chatbot.css';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  suggestions?: { title: string; link: string }[];
}

export const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: 'Hello! I am Abhilekhya AI, your personal study assistant. having trouble understanding a topic or looking for specific notes? Let me know!',
      suggestions: [
        { title: 'Calculus III Limits', link: '/product/1' },
      ]
    }
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Mock AI response
    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: `Here is a breakdown of that concept... [Mock AI response]. Check out these highly-rated resources that explain it better:`,
        suggestions: [
          { title: 'Advanced Mechanics Notes', link: '/explore' },
          { title: 'Fluid Dynamics PYQ', link: '/explore' }
        ]
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 1000);
  };

  return (
    <div className="chatbot-page">
      <div className="chat-sidebar">
        <div className="sidebar-header">
          <h3><Sparkles size={18} /> AI Assistant</h3>
        </div>
        <div className="chat-history-list">
          <div className="history-item active">Current Session</div>
          <div className="history-item">Thermodynamics DB</div>
          <div className="history-item">Organic Chem Revision</div>
        </div>
      </div>

      <div className="chat-main">
        <div className="chat-messages">
          {messages.map(msg => (
            <div key={msg.id} className={`message-row ${msg.sender}`}>
              <div className="message-avatar">
                {msg.sender === 'ai' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className="message-content">
                <p>{msg.text}</p>
                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="message-suggestions">
                    {msg.suggestions.map((sug, idx) => (
                      <a key={idx} href={sug.link} className="suggestion-chip">
                        <BookOpen size={14} /> {sug.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <div className="chat-input-area">
          <form onSubmit={handleSend} className="chat-form">
            <Input
              type="text"
              placeholder="Ask anything (e.g., Explain Newton's Third Law)..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="chat-input-field"
            />
            <Button type="submit" variant="primary" leftIcon={<Send size={18} />}>Send</Button>
          </form>
          <p className="chat-disclaimer">AI can make mistakes. Verify important facts with your professors.</p>
        </div>
      </div>
    </div>
  );
};
