import { useState, useRef, useEffect } from 'react';
import MessageItem from './MessageItem';

const ChatInterface = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { content: input, role: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Simulated response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { content: "Here's a helpful answer (mock). Replace with backend.", role: 'assistant' },
      ]);
    }, 700);
  };

  useEffect(() => {
    // scroll to bottom when messages change
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-screen">
      <header className="px-4 py-3 border-b">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">New conversation</h3>
          <div className="text-sm text-slate-500">examples • instructions</div>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-white to-slate-50">
        {messages.length === 0 && (
          <div className="text-center text-slate-400 mt-12">
            Start the conversation — ask anything.
          </div>
        )}
        {messages.map((message, index) => (
          <MessageItem key={index} message={message} />
        ))}
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t bg-white">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Send a message..."
            className="flex-1 px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Send
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatInterface;
