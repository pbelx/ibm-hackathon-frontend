import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader } from 'lucide-react';
import UITrigger from './UITrigger';

function Chat({ apiUrl }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [channel, setChannel] = useState('web');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message to chat
    const userMessage = input;
    setMessages((prev) => [
      ...prev,
      { type: 'user', content: userMessage, timestamp: new Date() },
    ]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch(`${apiUrl}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          channel,
          when_iso: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          type: 'agent',
          content: data.agent_message,
          metadata: data.metadata,
          uiTrigger: data.ui_trigger,
          techCard: data.tech_card,
          timestamp: new Date(),
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          type: 'error',
          content: `Error: ${error.message}`,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Chat Window */}
      <div className="lg:col-span-2 bg-white rounded-lg shadow">
        <div className="h-96 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <p className="text-lg font-medium mb-2">Start a conversation</p>
                  <p className="text-sm">Send a message to the dispatcher agent</p>
                </div>
              </div>
            )}
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} w-full`}>
                <div
                  className={`${
                    msg.type === 'user'
                      ? 'max-w-xs lg:max-w-md xl:max-w-lg bg-blue-600 text-white px-4 py-2 rounded-lg'
                      : msg.type === 'error'
                      ? 'max-w-xs lg:max-w-md xl:max-w-lg bg-red-100 text-red-700 border border-red-300 px-4 py-2 rounded-lg'
                      : 'w-full'
                  }`}
                >
                  {msg.type !== 'error' && msg.type !== 'user' && (
                    <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg inline-block">
                      <p className="text-sm">{msg.content}</p>
                    </div>
                  )}
                  {msg.type === 'user' && <p className="text-sm">{msg.content}</p>}
                  {msg.type === 'error' && <p className="text-sm">{msg.content}</p>}
                  {msg.uiTrigger && (
                    <UITrigger
                      trigger={msg.uiTrigger}
                      techCard={msg.techCard}
                      metadata={msg.metadata}
                    />
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 px-4 py-2 rounded-lg">
                  <Loader className="w-4 h-4 animate-spin text-gray-600" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="border-t border-gray-200 p-4 space-y-3">
            <div>
              <label className="text-sm text-gray-600">Channel</label>
              <select
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              >
                <option value="web">Web</option>
                <option value="phone">Phone</option>
                <option value="chat">Chat</option>
                <option value="email">Email</option>
              </select>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Info Panel */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="font-semibold text-gray-900 mb-4">Chat Info</h3>
        <div className="space-y-4 text-sm">
          <div>
            <p className="text-gray-600 font-medium">Messages</p>
            <p className="text-2xl font-bold text-blue-600">{messages.length}</p>
          </div>
          <div className="bg-blue-50 p-3 rounded border border-blue-200">
            <p className="text-blue-900 text-xs">
              This chat interface communicates with the Universal Dispatcher API. Try asking about service requests, assignments, or quotes.
            </p>
          </div>
          <div>
            <p className="text-gray-600 font-medium">Current Channel</p>
            <p className="text-sm text-gray-900 bg-gray-100 px-2 py-1 rounded mt-1">
              {channel}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chat;
