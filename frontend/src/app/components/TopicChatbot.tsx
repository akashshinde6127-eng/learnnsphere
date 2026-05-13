import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Send, Bot, User } from "lucide-react";
import { ThinkingDots } from "./animations/ThinkingDots";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface TopicChatbotProps {
  subject: string;
  topic: string;
  color: string;
}

export function TopicChatbot({ subject, topic, color }: TopicChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: `Hi! I'm your AI tutor for ${topic}. Ask me anything about this topic and I'll help you understand it better!`,
    },
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    const questionText = input;
    setInput("");
    setIsThinking(true);

    setTimeout(() => {
      setIsThinking(false);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "I'm a demo AI assistant. To enable real AI responses, please connect to Supabase and configure your AI API key (OpenAI, Claude, or Gemini). For now, I can acknowledge your question about: " +
          questionText,
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="sticky top-20 bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-[600px]"
    >
      <div className="p-4 border-b flex items-center gap-3" style={{ backgroundColor: `${color}10` }}>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white"
          style={{ backgroundColor: color }}
        >
          <Bot className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-slate-800">AI Tutor</h3>
          <p className="text-sm text-slate-600">{subject}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 ${
              message.role === "user" ? "flex-row-reverse" : ""
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.role === "assistant"
                  ? "text-white"
                  : "bg-slate-200 text-slate-700"
              }`}
              style={
                message.role === "assistant"
                  ? { backgroundColor: color }
                  : undefined
              }
            >
              {message.role === "assistant" ? (
                <Bot className="w-5 h-5" />
              ) : (
                <User className="w-5 h-5" />
              )}
            </div>
            <div
              className={`flex-1 rounded-2xl p-3 ${
                message.role === "user"
                  ? "bg-slate-100 text-slate-800"
                  : "text-slate-700"
              }`}
              style={
                message.role === "assistant"
                  ? { backgroundColor: `${color}10` }
                  : undefined
              }
            >
              {message.content}
            </div>
          </motion.div>
        ))}
        {isThinking && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-3"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white"
              style={{ backgroundColor: color }}
            >
              <Bot className="w-5 h-5" />
            </div>
            <div
              className="flex-1 rounded-2xl p-3"
              style={{ backgroundColor: `${color}10` }}
            >
              <ThinkingDots color={color} />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question..."
            className="flex-1 px-4 py-2 border border-slate-300 rounded-lg outline-none focus:border-2"
            style={{ borderColor: input ? color : undefined }}
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg text-white transition-transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            style={{ backgroundColor: color }}
            disabled={!input.trim()}
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </motion.div>
  );
}
