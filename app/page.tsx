'use client';

import { useState } from 'react';
import { Send, Sparkles, Twitter, Instagram, Linkedin, Facebook, Calendar, TrendingUp, MessageCircle } from 'lucide-react';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

type Task = {
  id: string;
  type: string;
  description: string;
  status: 'pending' | 'completed';
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hello! I\'m your AI social media agent. I can help you with:\n\n• Generate engaging post content\n• Schedule posts across platforms\n• Analyze trending topics\n• Create content calendars\n• Suggest hashtags and captions\n• Optimize posting times\n\nWhat would you like help with today?'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, history: messages }),
      });

      const data = await response.json();

      if (data.tasks) {
        setTasks(prev => [...prev, ...data.tasks]);
      }

      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.'
      }]);
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    { icon: Twitter, label: 'Create Tweet', action: 'Generate an engaging tweet about' },
    { icon: Instagram, label: 'Instagram Post', action: 'Create an Instagram caption for' },
    { icon: Linkedin, label: 'LinkedIn Post', action: 'Write a professional LinkedIn post about' },
    { icon: Calendar, label: 'Content Calendar', action: 'Create a 7-day content calendar for' },
    { icon: TrendingUp, label: 'Trending Topics', action: 'What are trending topics in' },
    { icon: MessageCircle, label: 'Engagement Tips', action: 'Give me engagement tips for' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-purple-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              AI Social Media Agent
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-300">Your intelligent assistant for social media management</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
              <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Quick Actions</h2>
              <div className="space-y-2">
                {quickActions.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInput(item.action + ' ')}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900 transition-colors text-left"
                  >
                    <item.icon className="w-5 h-5 text-purple-600" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{item.label}</span>
                  </button>
                ))}
              </div>

              {/* Active Tasks */}
              {tasks.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold mb-3 text-gray-800 dark:text-white">Active Tasks</h3>
                  <div className="space-y-2">
                    {tasks.slice(-5).map((task) => (
                      <div key={task.id} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-purple-600">{task.type}</span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            task.status === 'completed'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {task.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-200 mt-1">{task.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl flex flex-col" style={{ height: '600px' }}>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl px-4 py-3">
                      <div className="flex gap-2">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input */}
              <form onSubmit={handleSubmit} className="p-4 border-t dark:border-gray-700">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask me to create content, schedule posts, or analyze trends..."
                    className="flex-1 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-600"
                    disabled={loading}
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
