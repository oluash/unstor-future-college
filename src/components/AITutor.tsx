import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, Bot, User } from 'lucide-react';
import { useCollegeStore } from '@/store/collegeStore';

const TUTOR_RESPONSES: Record<string, string[]> = {
  electrical: [
    "Always turn off the main breaker before starting any electrical work. Safety first!",
    "When wiring a socket, remember: Brown = Live, Blue = Neutral, Green/Yellow = Earth.",
    "Use a multimeter to test voltage before touching any wires. Non-contact testers are also useful.",
    "If you see sparks or smell burning, stop immediately and call your instructor.",
    "Circuit breakers protect against overload. If one trips, find the cause before resetting.",
    "Never work on live circuits. Always use lock-out/tag-out procedures.",
  ],
  plumbing: [
    "Always shut off the water supply before disassembling any pipe fitting.",
    "Use PTFE tape on threaded joints — wrap clockwise 3-5 turns for a proper seal.",
    "When soldering copper pipes, clean the joint with emery cloth and apply flux evenly.",
    "Check your work with a pressure test before closing walls. Small leaks become big problems.",
    "PVC pipes need primer before cement. The purple primer indicates proper preparation.",
  ],
  construction: [
    "Check your spirit level frequently — even experienced builders can go off-level.",
    "Mortar consistency is key: it should hold its shape on the trowel but spread smoothly.",
    "Always wear a hard hat on site. Falling objects are the #1 cause of injury.",
    "When laying bricks, maintain a 10mm bed joint and 75mm perp joint for standard walls.",
    "Scaffold safety: always use three points of contact when climbing.",
  ],
  mechanic: [
    "Always use axle stands when working under a vehicle. Never trust a jack alone.",
    "Torque specifications exist for a reason. Over-tightening damages threads.",
    "When diagnosing, start with the simplest cause first. Check fuses before replacing parts.",
    "Hot engine components can cause serious burns. Wait for the engine to cool.",
    "Dispose of used oil properly. Environmental regulations apply to everyone.",
  ],
  fashion: [
    "Always pre-wash fabric before cutting to prevent shrinkage after construction.",
    "Measure twice, cut once. Accuracy in pattern cutting saves hours of correction.",
    "Keep your sewing machine clean and oiled for consistent stitch quality.",
    "When pinning, place pins perpendicular to the seam line for easy removal while sewing.",
    "Press as you sew. Ironing at each stage gives a professional finish.",
  ],
  default: [
    "Welcome to UNSTOR Virtual College! I'm your AI tutor. How can I help today?",
    "Remember to save your progress regularly. Your work is important.",
    "If you're stuck, try a different approach. Sometimes stepping back helps you see the solution.",
    "Practice makes perfect. The more time you spend in the workshops, the better your skills become.",
    "Don't forget your PPE! Safety gear is required in all workshop environments.",
    "You can access your schedule from the Dashboard to see your upcoming classes.",
    "If you need help from a human tutor, send them a message through the messaging system.",
  ],
};

export default function AITutor() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ from: 'ai' | 'user'; text: string }[]>([
    { from: 'ai', text: "Hello! I'm your AI tutor. Press 'T' to toggle this panel. How can I help?" },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const currentTrade = useCollegeStore((s) => s.currentTrade);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 't' || e.key === 'T') {
        if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const getResponse = (userText: string) => {
    const trade = currentTrade || 'default';
    const responses = TUTOR_RESPONSES[trade] || TUTOR_RESPONSES.default;
    // Simple keyword matching
    const lower = userText.toLowerCase();
    for (const r of responses) {
      if (lower.includes('safety') && r.includes('safety')) return r;
      if (lower.includes('tool') && r.includes('tool')) return r;
      if (lower.includes('help') && r.includes('help')) return r;
    }
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const userText = input.trim();
    setMessages((prev) => [...prev, { from: 'user', text: userText }]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      const response = getResponse(userText);
      setMessages((prev) => [...prev, { from: 'ai', text: response }]);
      setIsTyping(false);
    }, 800 + Math.random() * 1000);
  };

  return (
    <>
      {/* Floating Orb */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-[#C75D26] to-[#9E4A1E] shadow-lg shadow-[#C75D26]/30 flex items-center justify-center hover:scale-110 transition-transform"
          onClick={() => setIsOpen(true)}
        >
          <Sparkles className="w-6 h-6 text-white" />
        </motion.button>
      )}

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-96 h-[480px] bg-[#2A1A11] border border-[#C75D26]/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-[#120500] border-b border-[#C75D26]/20 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C75D26] to-[#9E4A1E] flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#F8F1ED]">AI Tutor</p>
                  <p className="text-[10px] text-[#4CAF50]">Online</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-lg hover:bg-[#F8F1ED]/10 text-[#A89388]">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex gap-2 ${m.from === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                    m.from === 'ai' ? 'bg-gradient-to-br from-[#C75D26] to-[#9E4A1E]' : 'bg-[#4A90E2]'
                  }`}>
                    {m.from === 'ai' ? <Bot className="w-3 h-3 text-white" /> : <User className="w-3 h-3 text-white" />}
                  </div>
                  <div className={`max-w-[80%] px-3 py-2 rounded-xl text-sm ${
                    m.from === 'ai'
                      ? 'bg-[#F8F1ED]/10 text-[#E8DDD6] rounded-tl-sm'
                      : 'bg-[#C75D26]/20 text-[#F8F1ED] rounded-tr-sm'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#C75D26] to-[#9E4A1E] flex items-center justify-center">
                    <Bot className="w-3 h-3 text-white" />
                  </div>
                  <div className="bg-[#F8F1ED]/10 px-3 py-2 rounded-xl rounded-tl-sm">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-[#A89388] rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-[#A89388] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <span className="w-1.5 h-1.5 bg-[#A89388] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="px-3 py-2 border-t border-[#C75D26]/20 bg-[#120500] shrink-0">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Ask your AI tutor..."
                  className="flex-1 bg-[#F8F1ED]/10 border border-[#5C4235] rounded-lg px-3 py-2 text-sm text-[#F8F1ED] placeholder-[#5C4235] focus:outline-none focus:border-[#C75D26]"
                />
                <button
                  onClick={sendMessage}
                  className="p-2 bg-[#C75D26] rounded-lg text-white hover:bg-[#E07B3C] transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
