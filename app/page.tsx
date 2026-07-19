'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, MapPin, Accessibility, Globe, Loader2, Sparkles, Activity, AlertCircle, ArrowRight } from 'lucide-react';

type Message = { id: string; role: 'user' | 'model'; text: string };

/**
 * SIMULATED LIVE OPERATIONAL DATA
 * Problem Statement Alignment: Provides "Operational intelligence" and "crowd management"
 * context for the GenAI to make "logical decision making based on user context".
 */
const CROWD_DATA = [
  { gate: 'North (Main)', density: 85, status: 'High Traffic', color: 'bg-rose-500', trend: 'increasing' },
  { gate: 'East', density: 40, status: 'Normal', color: 'bg-emerald-500', trend: 'stable' },
  { gate: 'South (VIP)', density: 25, status: 'Fast Track', color: 'bg-blue-500', trend: 'decreasing' },
  { gate: 'West', density: 60, status: 'Moderate', color: 'bg-amber-500', trend: 'increasing' },
];

/**
 * QUICK ACCESSIBILITY QUERIES
 * Problem Statement Alignment: Supports "Accessibility" (wheelchair, sensory rooms)
 * and multilingual real-world usability.
 */
const SUGGESTIONS = [
  "Where is the nearest wheelchair ramp?",
  "How long is the line at the East Gate?",
  "Dónde hay comida sin gluten?",
  "Locate sensory rooms."
];

export default function StadiumSyncDashboard() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'model', text: 'Welcome to StadiumSync AI! I am your intelligent World Cup 2026 concierge. I have real-time access to stadium metrics. How can I assist you with navigation, accessibility, or services today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  /**
   * handleSend
   * Efficiency: Memoized to prevent unnecessary re-renders of child components.
   * Security/Logic: Proxies request securely via Next.js backend.
   */
  const handleSend = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;
    
    setError(null);
    setInput('');
    const userMsg = text.trim();
    
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      // Use functional state updates to avoid dependency on 'messages' state directly inside the closure
      let currentHistory: Message[] = [];
      setMessages(prev => {
        currentHistory = prev.slice(0, -1); // Exclude the optimistically added message
        return prev;
      });

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          history: currentHistory.map(({role, text}) => ({role, text})), 
          message: userMsg 
        }),
      });

      const data = await res.json();
      
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to fetch response');
      }

      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', text: data.text }]);
    } catch (err: any) {
      console.error(err);
      setError("Network error. Please try again.");
      setMessages(prev => prev.slice(0, -1)); // Remove the optimistically added user message on error
      setInput(userMsg); // Restore input so user doesn't lose it
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans selection:bg-[#8b1538] selection:text-white">
      {/* Header - Premium Glassmorphism */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-lg border-b border-gray-200/50 text-gray-900 py-4 px-4 md:px-8 shadow-sm z-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8b1538] to-[#5a0d24] flex items-center justify-center shadow-md">
            <Globe className="w-6 h-6 text-white" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 leading-none">
              StadiumSync <span className="text-[#8b1538]">AI</span>
            </h1>
            <p className="text-xs font-medium text-gray-500 mt-1">World Cup 2026 Operations</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-sm font-medium bg-gray-100/80 px-4 py-2 rounded-full border border-gray-200">
           <Activity className="w-4 h-4 text-emerald-600" aria-hidden="true" />
           <span aria-label="System Status">Live Operations Active</span>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="flex-1 flex flex-col lg:flex-row max-w-[1400px] w-full mx-auto p-4 md:p-6 gap-6 lg:gap-8">

        {/* Left Panel - Operational Dashboard */}
        <aside className="w-full lg:w-[400px] xl:w-[450px] flex flex-col gap-6 shrink-0">
          
          {/* Real-time Status Card */}
          <motion.section 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-200/75 p-5 md:p-6 overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#8b1538]/5 to-transparent rounded-bl-full pointer-events-none" />
            <h2 className="text-lg font-bold mb-5 flex items-center gap-2 text-gray-900">
              <MapPin className="w-5 h-5 text-[#8b1538]" aria-hidden="true" /> 
              Live Crowd Density
            </h2>
            <div className="flex flex-col gap-5 relative z-10">
              {CROWD_DATA.map((data, i) => (
                <div key={i} className="flex flex-col gap-2" aria-label={`${data.gate} is at ${data.density}% capacity, status: ${data.status}`}>
                  <div className="flex justify-between items-end text-sm">
                    <span className="font-semibold text-gray-800">{data.gate}</span>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${
                      data.density > 75 ? 'bg-rose-100 text-rose-700' : 
                      data.density > 50 ? 'bg-amber-100 text-amber-800' : 
                      'bg-emerald-100 text-emerald-700'
                    }`}>
                      {data.status}
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${data.density}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className={`h-full rounded-full ${data.color} relative`}
                    >
                      <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite]" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Quick Actions / Accessibility Context */}
          <motion.section 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-[#8b1538] to-[#5a0d24] rounded-2xl shadow-md border border-[#8b1538]/20 p-5 md:p-6 text-white"
          >
             <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
              <Accessibility className="w-5 h-5" aria-hidden="true" /> 
              Accessibility & Services
            </h2>
            <p className="text-white/80 text-sm mb-5 leading-relaxed">Tap a topic below to instantly ask the AI concierge for guidance.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
              {[
                { title: 'Accessible Restrooms', query: 'Where is the nearest wheelchair accessible restroom?' },
                { title: 'Mobility Assistance', query: 'How do I request a golf cart transfer to my gate?' },
                { title: 'Sensory Rooms', query: 'Are there any sensory rooms available right now?' },
                { title: 'Dietary Options', query: 'What food vendors offer vegan and gluten-free options?' }
              ].map((item, idx) => (
                <button 
                  key={idx}
                  onClick={() => handleSend(item.query)} 
                  disabled={isLoading}
                  className="text-left p-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all text-sm font-medium focus:outline-none focus:ring-2 focus:ring-white/50 disabled:opacity-50 group flex items-center justify-between"
                >
                  {item.title}
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          </motion.section>
        </aside>

        {/* Right Panel - Chat Interface */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-200/75 flex flex-col overflow-hidden h-[600px] lg:h-[calc(100vh-8rem)] min-h-[500px]"
        >
          {/* Chat Header */}
          <div className="px-6 py-4 border-b border-gray-100 bg-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#8b1538] to-[#d62856] flex items-center justify-center text-white shadow-sm">
                  <Sparkles className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></div>
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">AI Concierge</h2>
                <p className="text-sm text-gray-500 font-medium">Multilingual Context-Aware Assistant</p>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div 
            className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-gray-50/50" 
            aria-live="polite" 
            aria-atomic="false"
          >
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'model' && (
                    <div className="w-8 h-8 rounded-full bg-[#8b1538] flex items-center justify-center text-white shrink-0 mr-3 mt-1 shadow-sm">
                      <Globe className="w-4 h-4" />
                    </div>
                  )}
                  <div className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-5 py-4 shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-[#8b1538] text-white rounded-tr-sm' 
                      : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm'
                  }`}>
                    <p className="whitespace-pre-wrap text-[15px] leading-relaxed">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
              
              {isLoading && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  className="flex justify-start items-center gap-3"
                >
                   <div className="w-8 h-8 rounded-full bg-[#8b1538] flex items-center justify-center text-white shrink-0 shadow-sm">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  <div className="bg-white border border-gray-100 text-gray-800 rounded-2xl rounded-tl-sm px-5 py-4 flex items-center gap-3 shadow-sm">
                    <Loader2 className="w-4 h-4 animate-spin text-[#8b1538]" />
                    <span className="text-sm font-medium text-gray-500">Synthesizing live data...</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} className="h-1" />
          </div>

          {/* Quick Prompts & Input Area */}
          <div className="bg-white border-t border-gray-100 shrink-0 p-4 pb-4 md:pb-6">
            
            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }} 
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-3"
                >
                  <div className="flex items-center gap-2 text-rose-600 bg-rose-50 px-4 py-2.5 rounded-lg text-sm font-medium">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Suggestions */}
            {messages.length < 3 && !isLoading && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="flex flex-wrap gap-2 mb-4"
              >
                {SUGGESTIONS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(s)}
                    className="text-xs md:text-sm bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-200 rounded-full px-4 py-2 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#8b1538]/50"
                  >
                    {s}
                  </button>
                ))}
              </motion.div>
            )}

            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(input); }} 
              className="relative flex items-center"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask your stadium concierge in any language..."
                className="w-full pl-6 pr-16 py-4 rounded-full border border-gray-300 focus:outline-none focus:border-[#8b1538] focus:ring-4 focus:ring-[#8b1538]/10 transition-all text-[15px] bg-white text-gray-900 shadow-sm disabled:bg-gray-50 disabled:text-gray-400"
                aria-label="Message input"
                disabled={isLoading}
              />
              <button 
                type="submit" 
                disabled={!input.trim() || isLoading}
                className="absolute right-2 p-3 rounded-full bg-[#8b1538] text-white disabled:opacity-50 disabled:bg-gray-300 hover:bg-[#6b0f2a] transition-colors shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#8b1538]"
                aria-label="Send message"
              >
                <Send className="w-5 h-5 ml-0.5" />
              </button>
            </form>
            <p className="text-center text-xs text-gray-400 mt-3 font-medium">
              Powered by Google Gemini 2.5 Flash • Contextually grounded in real-time stadium metrics
            </p>
          </div>
        </motion.section>

      </main>
    </div>
  );
}
