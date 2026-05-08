import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { X, Send } from 'lucide-react';
import maAssistIcon from '../assets/assistent/ma_assist.svg';
import './FloatingAssistant.scss';

const FloatingAssistant = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: t('chatbot.greeting') }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  // Update greeting when language changes
  useEffect(() => {
    setMessages(prev => {
      const newMessages = [...prev];
      if (newMessages.length > 0 && newMessages[0].id === 1) {
        newMessages[0].text = t('chatbot.greeting');
      }
      return newMessages;
    });
  }, [i18n.language, t]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    const lowerInput = input.toLowerCase();
    setInput('');

    // Basic Mock AI Logic
    setTimeout(() => {
      let aiResponse = t('chatbot.fallback');
      let actionLink = null;
      
      if (lowerInput.includes('medicare')) {
        aiResponse = t('chatbot.medicare');
        actionLink = { url: '/medicare', label: t('nav.medicare') + ' →' };
      } else if (lowerInput.includes('insurance') || lowerInput.includes('coverage') || lowerInput.includes('plan') || lowerInput.includes('seguro') || lowerInput.includes('cobertura')) {
        aiResponse = t('chatbot.insurance');
        actionLink = { url: '/portfolio', label: t('nav.portfolio') + ' →' };
      } else if (lowerInput.includes('appointment') || lowerInput.includes('schedule') || lowerInput.includes('meet') || lowerInput.includes('call') || lowerInput.includes('cita') || lowerInput.includes('programar') || lowerInput.includes('llamar')) {
        aiResponse = t('chatbot.appointment');
        actionLink = { url: '/contact', label: t('nav.contact') + ' →' };
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: aiResponse, link: actionLink }]);
    }, 1000);
  };

  return (
    <>
      <div className={`floating-assistant-btn ${isOpen ? 'hidden' : ''}`} onClick={() => setIsOpen(true)}>
        <div className="click-me-label">{t('chatbot.click_me')}</div>
        <div className="icon-wrapper">
          <img src={maAssistIcon} alt="AI Assistant" />
        </div>
      </div>

      <div className={`chat-panel-overlay ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(false)}></div>
      
      <div className={`chat-panel ${isOpen ? 'open' : ''}`}>
        <div className="chat-header">
          <div className="header-info">
            <img src={maAssistIcon} alt="AI Assistant" className="avatar" />
            <div>
              <h3>{t('chatbot.title')}</h3>
              <span className="status">{t('chatbot.online')}</span>
            </div>
          </div>
          <button className="close-btn" onClick={() => setIsOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <div className="chat-messages">
          {messages.map(msg => (
            <div key={msg.id} className={`message ${msg.sender}`}>
              <div className="bubble">
                <span style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</span>
                {msg.link && (
                  <div className="chat-action-link">
                    <Link to={msg.link.url} onClick={() => setIsOpen(false)}>
                      {msg.link.label}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form className="chat-input-area" onSubmit={handleSend}>
          <input 
            type="text" 
            placeholder={t('chatbot.placeholder')}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" disabled={!input.trim()}>
            <Send size={20} />
          </button>
        </form>
      </div>
    </>
  );
};

export default FloatingAssistant;
