import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import api from '../api/axiosConfig';

export default function Consult() {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Вітаю! Я ваш персональний тревел-асистент. Розкажіть, який відпочинок ви шукаєте?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/consult/ask', { message: input });
      setMessages(prev => [...prev, { role: 'ai', text: res.data.reply }]);
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: '⚠️ Сталася помилка. Асистент тимчасово недоступний.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '700px', margin: '30px auto', background: '#f4f7f6', borderRadius: '20px', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '80vh', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
      <div style={{ padding: '20px', background: '#007bff', color: 'white', textAlign: 'center', fontSize: '20px', fontWeight: 'bold' }}>
        AI Travel Guide ✈️
      </div>

      <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
            maxWidth: '80%',
            padding: '12px 18px',
            borderRadius: '18px',
            fontSize: '15px',
            lineHeight: '1.4',
            background: m.role === 'user' ? '#007bff' : '#fff',
            color: m.role === 'user' ? '#fff' : '#333',
            boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
          }}>
            {m.role === 'user' ? (
              m.text
            ) : (
              <ReactMarkdown
                components={{
                  // Відкриваємо в новій вкладці за допомогою стандартного <a>
                  // eslint-disable-next-line no-unused-vars
                  a: ({ node, children, href, ...props }) => (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: '#007bff',
                        textDecoration: 'underline',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                      }}
                    >
                      {children}
                    </a>
                  )
                }}
              >
                {m.text}
              </ReactMarkdown>
            )}
          </div>
        ))}
        {loading && <div style={{ alignSelf: 'flex-start', fontStyle: 'italic', color: '#888' }}>Асистент друкує...</div>}
        <div ref={chatEndRef} />
      </div>

      <form onSubmit={handleSend} style={{ padding: '20px', background: '#fff', display: 'flex', gap: '10px' }}>
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Наприклад: Хочу в Одесу до 4000 грн..."
          style={{ flex: 1, padding: '12px', borderRadius: '10px', border: '1px solid #ddd', outline: 'none' }}
        />
        <button disabled={loading} style={{ padding: '12px 25px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold', opacity: loading ? 0.6 : 1 }}>
          Відправити
        </button>
      </form>
    </div>
  );
}