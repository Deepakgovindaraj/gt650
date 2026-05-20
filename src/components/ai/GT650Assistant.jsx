import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { sendChatMessage } from '../../services/aiService';
import { useCart } from '../../context/CartContext';
import { useBuilds } from '../../context/BuildsContext';
import { useAuth } from '../../context/AuthContext';

export default function GT650Assistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Contexts
  const { items: cartItems } = useCart();
  const { currentBuild } = useBuilds();
  const { user } = useAuth();

  // START FRESH EVERY TIME
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        "Hi! I'm your GT 650 AI assistant. Ask me about mileage, maintenance, touring, mods, or accessories. I am aware of your current cart and custom build in the studio!",
    },
  ]);

  const endRef = useRef(null);

  // AUTO SCROLL
  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: 'smooth',
    });
  }, [messages, open]);

  // SEND MESSAGE
  const send = async () => {
    const text = input.trim();

    if (!text || loading) return;

    setInput('');

    const userMsg = {
      role: 'user',
      content: text,
    };

    setMessages((m) => [...m, userMsg]);
    setLoading(true);

    const context = {
      userName: user?.name || 'Rider',
      cartItems: cartItems.map((i) => `${i.name} (Qty: ${i.qty}, Price: ₹${i.price})`),
      build: currentBuild,
    };

    try {
      const reply = await sendChatMessage(text, messages, context);

      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          content: reply,
        },
      ]);
    } catch (err) {
      console.error(err);

      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          content: 'Sorry, AI is temporarily unavailable.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* FLOATING BUTTON */}
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-[100] w-14 h-14 rounded-full bg-red-700 text-white shadow-[0_0_30px_rgba(190,15,15,0.5)] flex items-center justify-center border border-red-500/50 hover:bg-red-600 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="GT 650 AI Assistant"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </motion.button>

      {/* CHAT WINDOW */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 20,
              scale: 0.95,
            }}
            className="fixed bottom-24 right-4 md:right-6 z-[100] w-[calc(100vw-2rem)] md:w-[400px] h-[min(70vh,520px)] rounded-2xl border border-zinc-700/80 bg-zinc-950/95 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* HEADER */}
            <motion.div className="px-4 py-3 border-b border-zinc-800 flex items-center gap-3 bg-gradient-to-r from-red-950/40 to-transparent">
              <div className="w-9 h-9 rounded-full bg-red-700/30 flex items-center justify-center">
                <Bot
                  size={18}
                  className="text-red-400"
                />
              </div>

              <div>
                <p className="text-sm font-bold">
                  GT 650 Assistant
                </p>

                <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                  AI · Maintenance · Touring
                </p>
              </div>
            </motion.div>

            {/* CHAT BODY */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.role === 'user'
                      ? 'justify-end'
                      : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-red-700/90 text-white rounded-br-md'
                        : 'bg-zinc-800/80 text-gray-200 border border-zinc-700/50 rounded-bl-md'
                    }`}
                  >
                    <ReactMarkdown>
                      {msg.content}
                    </ReactMarkdown>
                  </div>
                </div>
              ))}

              {loading && (
                <p className="text-xs text-gray-500 animate-pulse">
                  Thinking...
                </p>
              )}

              <div ref={endRef} />
            </div>

            {/* INPUT */}
            <form
              className="p-3 border-t border-zinc-800 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
            >
              <input
                value={input}
                onChange={(e) =>
                  setInput(e.target.value)
                }
                placeholder="Ask about GT 650..."
                className="flex-1 bg-zinc-900/80 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-red-700/60"
              />

              <button
                type="submit"
                disabled={loading}
                className="p-2 rounded-xl bg-red-700 hover:bg-red-600 disabled:opacity-50 transition-colors"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}