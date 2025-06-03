'use client'
import React, { useState, useRef, useEffect } from 'react';
import { Send, Search, Users, Brain, Sparkles, User, Clock, CheckCircle, AlertCircle } from 'lucide-react';

// Type definitions
interface Message {
  id: number;
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
  candidatesFound?: number;
}

interface Employee {
  id: number;
  name: string;
  skills: string[];
  experience_years: number;
  projects: string[];
  availability: string;
}

interface SearchParams {
  skill: string;
  minExperience: number;
}

interface ChatResponse {
  response: string;
  candidates_found: number;
}

const HiraChatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'bot',
      content: "Hello! I'm HIRA, your HR assistant. I can help you find the perfect candidates for your projects. Try asking me something like 'Find Python developers with 3+ years experience' or 'Who has worked on healthcare projects?'",
      timestamp: new Date(),
      candidatesFound: 0
    }
  ]);
  const [inputValue, setInputValue] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'search'>('chat');
  const [searchParams, setSearchParams] = useState<SearchParams>({ skill: '', minExperience: 0 });
  const [searchResults, setSearchResults] = useState<Employee[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Simulate API call to /chat endpoint
      const response = await fetch('/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: inputValue }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data: ChatResponse = await response.json();
      
      const botMessage: Message = {
        id: Date.now() + 1,
        type: 'bot',
        content: data.response,
        timestamp: new Date(),
        candidatesFound: data.candidates_found
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      // Fallback with mock response for demo
      console.error('Something went wrong:', error);
      const mockResponse: ChatResponse = {
        response: `I found several candidates matching your query "${inputValue}". Here are some relevant matches:\n\n**John Smith** - Senior Python Developer with 5 years experience\n- Skills: Python, Django, PostgreSQL\n- Recent projects: E-commerce platform, Data analytics dashboard\n- Availability: Available\n\n**Sarah Johnson** - Full-stack Developer with 4 years experience\n- Skills: Python, React, Node.js\n- Recent projects: Healthcare management system, Mobile app backend\n- Availability: Available\n\nWould you like me to search for more specific criteria?`,
        candidates_found: 2
      };

      const botMessage: Message = {
        id: Date.now() + 1,
        type: 'bot',
        content: mockResponse.response,
        timestamp: new Date(),
        candidatesFound: mockResponse.candidates_found
      };

      setMessages(prev => [...prev, botMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchParams.skill.trim()) return;

    setIsSearching(true);
    try {
      // Simulate API call to /employees/search endpoint
      const response = await fetch(`/employees/search?skill=${encodeURIComponent(searchParams.skill)}&min_experience=${searchParams.minExperience}`);
      
      if (!response.ok) {
        throw new Error('Search failed');
      }

      const data: Employee[] = await response.json();
      setSearchResults(data);
    } catch (error) {
      console.error('Something went wrong:', error);
      const mockResults: Employee[] = [
        {
          id: 1,
          name: "John Smith",
          skills: ["Python", "Django", "PostgreSQL", "AWS"],
          experience_years: 5,
          projects: ["E-commerce Platform", "Data Analytics Dashboard"],
          availability: "Available"
        },
        {
          id: 2,
          name: "Sarah Johnson",
          skills: ["Python", "React", "Node.js", "Docker"],
          experience_years: 4,
          projects: ["Healthcare Management System", "Mobile App Backend"],
          availability: "Available"
        }
      ];
      setSearchResults(mockResults);
    } finally {
      setIsSearching(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickPrompts = [
    "Find React developers with 3+ years experience",
    "Who has worked on mobile applications?",
    "Suggest candidates for a machine learning project",
    "Find full-stack developers available immediately"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto max-w-7xl h-screen flex flex-col">
        {/* Header */}
        <header className="bg-black/20 backdrop-blur-xl border-b border-white/10 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">HIRA</h1>
                <p className="text-sm text-gray-300">HR Intelligence Resource Assistant</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-300">Total Candidates</p>
                <p className="text-xl font-bold text-white">1,247</p>
              </div>
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </header>

        {/* Tab Navigation */}
        <div className="bg-black/10 backdrop-blur-xl border-b border-white/10">
          <div className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('chat')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'chat'
                  ? 'border-purple-400 text-purple-400'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Brain className="w-4 h-4" />
                <span>AI Chat</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('search')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'search'
                  ? 'border-purple-400 text-purple-400'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Search className="w-4 h-4" />
                <span>Advanced Search</span>
              </div>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-hidden">
          {activeTab === 'chat' ? (
            <div className="h-full flex flex-col">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-3xl rounded-2xl px-6 py-4 ${
                        message.type === 'user'
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                          : 'bg-white/10 backdrop-blur-xl border border-white/20 text-white'
                      }`}
                    >
                      {message.type === 'bot' && (
                        <div className="flex items-center space-x-2 mb-3">
                          <div className="w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                            <Brain className="w-3 h-3 text-white" />
                          </div>
                          <span className="text-sm font-medium text-purple-300">HIRA</span>
                          {message.candidatesFound && message.candidatesFound > 0 && (
                            <span className="bg-green-500/20 text-green-300 px-2 py-1 rounded-full text-xs">
                              {message.candidatesFound} candidates found
                            </span>
                          )}
                        </div>
                      )}
                      <div className="whitespace-pre-wrap">{message.content}</div>
                      <div className="text-xs opacity-70 mt-2">
                        {message.timestamp.toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                          <Brain className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm font-medium text-purple-300">HIRA</span>
                      </div>
                      <div className="flex items-center space-x-2 mt-3">
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <span className="text-sm text-gray-300 ml-2">Analyzing candidates...</span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Prompts */}
              {messages.length <= 1 && (
                <div className="px-6 pb-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {quickPrompts.map((prompt, index) => (
                      <button
                        key={index}
                        onClick={() => setInputValue(prompt)}
                        className="text-left p-4 bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 rounded-xl text-gray-300 hover:text-white transition-all duration-200 hover:scale-105"
                      >
                        <div className="flex items-center space-x-2">
                          <Sparkles className="w-4 h-4 text-purple-400" />
                          <span className="text-sm">{prompt}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="p-6 bg-black/20 backdrop-blur-xl border-t border-white/10">
                <div className="flex space-x-4">
                  <div className="flex-1 relative">
                    <textarea
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask me to find candidates..."
                      className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                      rows={1}
                      style={{ minHeight: '56px' }}
                    />
                  </div>
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isLoading}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-2xl px-6 py-4 transition-all duration-200 hover:scale-105"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full p-6">
              <div className="max-w-4xl mx-auto">
                {/* Search Form */}
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 mb-6">
                  <h2 className="text-xl font-bold text-white mb-4">Advanced Employee Search</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Required Skill</label>
                      <input
                        type="text"
                        value={searchParams.skill}
                        onChange={(e) => setSearchParams(prev => ({ ...prev, skill: e.target.value }))}
                        placeholder="e.g., Python, React, AWS"
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Min Experience (Years)</label>
                      <input
                        type="number"
                        value={searchParams.minExperience}
                        onChange={(e) => setSearchParams(prev => ({ ...prev, minExperience: parseInt(e.target.value) || 0 }))}
                        min="0"
                        max="20"
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                    <div className="flex items-end">
                      <button
                        onClick={handleSearch}
                        disabled={!searchParams.skill.trim() || isSearching}
                        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl px-6 py-3 transition-all duration-200 hover:scale-105"
                      >
                        {isSearching ? 'Searching...' : 'Search'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Search Results */}
                <div className="space-y-4">
                  {searchResults.map((employee) => (
                    <div key={employee.id} className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-200">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                            <User className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-white">{employee.name}</h3>
                            <div className="flex items-center space-x-2 text-sm text-gray-300">
                              <Clock className="w-4 h-4" />
                              <span>{employee.experience_years} years experience</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {employee.availability === 'Available' ? (
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          ) : (
                            <AlertCircle className="w-5 h-5 text-yellow-400" />
                          )}
                          <span className={`text-sm ${employee.availability === 'Available' ? 'text-green-400' : 'text-yellow-400'}`}>
                            {employee.availability}
                          </span>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <div className="mb-3">
                          <h4 className="text-sm font-medium text-gray-300 mb-2">Skills</h4>
                          <div className="flex flex-wrap gap-2">
                            {employee.skills.map((skill: string, index: number) => (
                              <span key={index} className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-sm font-medium text-gray-300 mb-2">Recent Projects</h4>
                          <div className="flex flex-wrap gap-2">
                            {employee.projects.map((project: string, index: number) => (
                              <span key={index} className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs">
                                {project}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {searchResults.length === 0 && !isSearching && (
                  <div className="text-center py-12">
                    <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-400">No search results yet. Try searching for candidates above.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HiraChatbot;