import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, Users, User, Search, Paperclip, Smile } from 'lucide-react';
type MessageFromType = 'ai' | 'learner' | 'tutor';

type ConversationMessage = {
  id: string;
  from: string;
  fromType: MessageFromType;
  content: string;
  timestamp: string;
  read: boolean;
};

const CONVERSATIONS = [
  {
    id: 'ai-tutor', name: 'AI Tutor', type: 'ai' as const,
    avatar: '#C75D26', lastMessage: 'Need help with electrical wiring?', lastTimestamp: '2m ago', unread: 1,
    messages: [
      { id: 'm1', from: 'AI Tutor', fromType: 'ai' as const, content: "Hello! I'm your AI tutor. How can I help with your studies today?", timestamp: '10:00 AM', read: true },
      { id: 'm2', from: 'You', fromType: 'learner' as const, content: "I'm confused about the live wire in a 3-pin socket", timestamp: '10:05 AM', read: true },
      { id: 'm3', from: 'AI Tutor', fromType: 'ai' as const, content: 'The live wire is Brown and connects to the right pin (when facing the socket). Always turn off the breaker first! The earth wire (Green/Yellow) is the safety wire that prevents shocks.', timestamp: '10:06 AM', read: true },
      { id: 'm4', from: 'AI Tutor', fromType: 'ai' as const, content: 'Need help with electrical wiring?', timestamp: '2m ago', read: false },
    ]
  },
  {
    id: 'class-group', name: 'Electrical Level 2', type: 'group' as const,
    avatar: '#4A90E2', lastMessage: 'Mr. Hendricks: Test moved to Friday', lastTimestamp: '1h ago', unread: 3,
    messages: [
      { id: 'm1', from: 'Mr. Hendricks', fromType: 'tutor' as const, content: "Remember to bring your multimeters for tomorrow's practical", timestamp: '9:00 AM', read: true },
      { id: 'm2', from: 'Sarah N.', fromType: 'learner' as const, content: 'Can someone help me with the circuit diagram?', timestamp: '9:30 AM', read: true },
      { id: 'm3', from: 'John P.', fromType: 'learner' as const, content: 'I can help! Which part are you stuck on?', timestamp: '9:35 AM', read: false },
      { id: 'm4', from: 'Mr. Hendricks', fromType: 'tutor' as const, content: 'Test moved to Friday', timestamp: '1h ago', read: false },
    ]
  },
  {
    id: 'peer-sarah', name: 'Sarah Nkosi', type: 'peer' as const,
    avatar: '#E91E63', lastMessage: 'Thanks for the help!', lastTimestamp: '2h ago', unread: 0,
    messages: [
      { id: 'm1', from: 'Sarah Nkosi', fromType: 'learner' as const, content: 'Hey, are you in the workshop today?', timestamp: '8:00 AM', read: true },
      { id: 'm2', from: 'You', fromType: 'learner' as const, content: "Yes, I'm practicing pipe fitting. Want to join?", timestamp: '8:15 AM', read: true },
      { id: 'm3', from: 'Sarah Nkosi', fromType: 'learner' as const, content: 'Thanks for the help!', timestamp: '2h ago', read: true },
    ]
  },
  {
    id: 'tutor', name: 'Mr. Hendricks', type: 'tutor' as const,
    avatar: '#4CAF50', lastMessage: 'Please submit your assignment', lastTimestamp: '3h ago', unread: 1,
    messages: [
      { id: 'm1', from: 'Mr. Hendricks', fromType: 'tutor' as const, content: 'Your last practical showed good improvement. Keep practicing the wire stripping technique.', timestamp: 'Yesterday', read: true },
      { id: 'm2', from: 'Mr. Hendricks', fromType: 'tutor' as const, content: 'Please submit your assignment by Friday.', timestamp: '3h ago', read: false },
    ]
  },
];

export default function Messages() {
  const [activeConv, setActiveConv] = useState('ai-tutor');
  const [input, setInput] = useState('');
  const [convMessages, setConvMessages] = useState<Record<string, ConversationMessage[]>>(
    Object.fromEntries(CONVERSATIONS.map((c) => [c.id, c.messages]))
  );

  const activeConversation = CONVERSATIONS.find((c) => c.id === activeConv)!;
  const messages = convMessages[activeConv] || [];

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg: ConversationMessage = { id: Date.now().toString(), from: 'You', fromType: 'learner', content: input.trim(), timestamp: 'Just now', read: true };
    setConvMessages((prev) => ({ ...prev, [activeConv]: [...(prev[activeConv] || []), newMsg] }));
    setInput('');
  };

  const typeIcons = { ai: Bot, group: Users, peer: User, tutor: User };

  return (
    <div className="h-[calc(100dvh-3.5rem)] flex">
      {/* Sidebar */}
      <div className="w-80 bg-[#2A1A11] border-r border-[#F8F1ED]/5 flex flex-col">
        <div className="p-4 border-b border-[#F8F1ED]/5">
          <h2 className="font-display text-xl text-[#F8F1ED] mb-3">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5C4235]" />
            <input placeholder="Search conversations..." className="w-full bg-[#1D0800] border border-[#5C4235] rounded-lg pl-9 pr-3 py-2 text-sm text-[#F8F1ED] placeholder-[#5C4235] focus:outline-none focus:border-[#C75D26]" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {CONVERSATIONS.map((conv) => {
            const Icon = typeIcons[conv.type];
            return (
              <button
                key={conv.id}
                onClick={() => setActiveConv(conv.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[#F8F1ED]/5 transition-colors ${
                  activeConv === conv.id ? 'bg-[#C75D26]/10 border-l-2 border-l-[#C75D26]' : 'border-l-2 border-l-transparent'
                }`}
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: conv.avatar }}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  {conv.unread > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D32F2F] rounded-full text-[10px] text-white flex items-center justify-center">{conv.unread}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#F8F1ED] truncate">{conv.name}</p>
                  <p className="text-xs text-[#A89388] truncate">{conv.lastMessage}</p>
                </div>
                <span className="text-[10px] text-[#5C4235] shrink-0">{conv.lastTimestamp}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-[#1D0800]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#F8F1ED]/5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: activeConversation.avatar }}>
            {(() => { const Icon = typeIcons[activeConversation.type]; return <Icon className="w-4 h-4 text-white" />; })()}
          </div>
          <div>
            <p className="text-sm font-medium text-[#F8F1ED]">{activeConversation.name}</p>
            <p className="text-xs text-[#4CAF50]">{activeConversation.type === 'ai' ? 'Always online' : 'Online'}</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.fromType === 'learner' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm ${
                  msg.fromType === 'learner'
                    ? 'bg-[#C75D26] text-white rounded-br-sm'
                    : msg.fromType === 'ai'
                    ? 'bg-gradient-to-r from-[#C75D26]/20 to-[#9E4A1E]/20 text-[#E8DDD6] border border-[#C75D26]/20 rounded-bl-sm'
                    : 'bg-[#2A1A11] text-[#E8DDD6] border border-[#F8F1ED]/5 rounded-bl-sm'
                }`}>
                  {msg.fromType !== 'learner' && <p className="text-xs text-[#C75D26] mb-1">{msg.from}</p>}
                  <p>{msg.content}</p>
                  <p className={`text-[10px] mt-1 ${msg.fromType === 'learner' ? 'text-[#F8F1ED]/60' : 'text-[#5C4235]'}`}>{msg.timestamp}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Input */}
        <div className="px-6 py-4 border-t border-[#F8F1ED]/5">
          <div className="flex gap-2">
            <button className="p-2 text-[#5C4235] hover:text-[#A89388]"><Paperclip className="w-5 h-5" /></button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type a message..."
              className="flex-1 bg-[#2A1A11] border border-[#5C4235] rounded-xl px-4 py-2.5 text-sm text-[#F8F1ED] placeholder-[#5C4235] focus:outline-none focus:border-[#C75D26]"
            />
            <button className="p-2 text-[#5C4235] hover:text-[#A89388]"><Smile className="w-5 h-5" /></button>
            <button
              onClick={sendMessage}
              className="p-2.5 bg-[#C75D26] rounded-xl text-white hover:bg-[#E07B3C] transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
