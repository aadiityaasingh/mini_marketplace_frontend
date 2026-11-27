import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { INSTITUTION } from "../config/institution";

export default function CampusBot() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const initialWelcome = {
    id: "welcome",
    sender: "bot",
    text: `👋 **Namaste! I am your RISU Campus Concierge.**\n\nI can help you find course essentials (drafters, aprons, calculators), check fair second-hand prices, find safe meetup spots on campus, or search active student listings.\n\nClick a suggestion below or type your question:`,
    quickChips: [
      "🎒 1st-Year B.Tech Kit",
      "🚲 Find Cycles & Hostel Gear",
      "💰 Fair Price Guide",
      "🛡️ Safe Meetup Spots",
      "📐 Engineering Drafter & Books",
    ],
    products: [],
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };

  const [messages, setMessages] = useState(() => {
    try {
      const saved = sessionStorage.getItem("risu_bot_history");
      return saved ? JSON.parse(saved) : [initialWelcome];
    } catch {
      return [initialWelcome];
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem("risu_bot_history", JSON.stringify(messages));
    } catch (e) {
      console.warn("Could not save bot chat history:", e);
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isMinimized, loading]);

  const handleSend = async (textToSend) => {
    const query = (textToSend || input).trim();
    if (!query || loading) return;

    const userMsg = {
      id: "u_" + Date.now(),
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await api.post("/bot/chat", { message: query });

      const botReply = {
        id: "b_" + Date.now(),
        sender: "bot",
        text: res.data.reply || "Here is what I found for you:",
        products: res.data.products || [],
        source: res.data.source || "campus_engine",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botReply]);
    } catch (err) {
      console.error("Bot chat error:", err);
      const fallbackMsg = {
        id: "err_" + Date.now(),
        sender: "bot",
        text: "I am having temporary trouble checking the marketplace database right now. Please try asking again in a moment, or browse the categories directly!",
        products: [],
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = () => {
    setMessages([initialWelcome]);
    try {
      sessionStorage.removeItem("risu_bot_history");
    } catch {}
  };

  const handleProductClick = (productId) => {
    navigate(`/products/${productId}`);
  };

  return (
    <aside aria-label="RISU Campus Assistant" className="fixed bottom-5 right-5 z-50 select-none">
      {/* Floating Launcher Button (Visible when widget is closed) */}
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          className="group relative flex items-center gap-2.5 rounded-full bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border border-cyan-400/50 p-2.5 pr-4 shadow-xl shadow-cyan-500/20 transition-all duration-300 hover:scale-105 hover:border-cyan-300 hover:shadow-cyan-400/40 active:scale-95 text-white"
          title="Open RISU Campus Assistant"
        >
          {/* Animated Glow Halo */}
          <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 opacity-40 blur-xs transition duration-300 group-hover:opacity-75" />

          {/* Bot Avatar Icon */}
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-600 to-blue-600 text-white shadow-inner">
            <svg
              className="h-5 w-5 animate-pulse"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="10" rx="2" />
              <circle cx="12" cy="5" r="2" />
              <path d="M12 7v4" />
              <line x1="8" y1="16" x2="8.01" y2="16" />
              <line x1="16" y1="16" x2="16.01" y2="16" />
            </svg>
            {/* Live Indicator Dot */}
            <span className="absolute top-0 right-0 h-3 w-3 rounded-full border-2 border-slate-950 bg-emerald-400" />
          </div>

          <div className="relative text-left">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                RISU Assistant
              </span>
              <span className="rounded-full bg-cyan-500/20 px-1.5 py-0.2 text-[9px] font-semibold text-cyan-200 border border-cyan-400/30">
                AI
              </span>
            </div>
            <p className="text-[11px] text-slate-300 font-medium leading-none">
              Campus Concierge
            </p>
          </div>
        </button>
      )}

      {/* Chat Window Panel */}
      {isOpen && (
        <div
          className={`relative flex flex-col overflow-hidden rounded-2xl border border-cyan-500/40 bg-slate-950/95 backdrop-blur-xl shadow-2xl shadow-cyan-950/60 transition-all duration-300 text-slate-100 ${
            isMinimized
              ? "h-14 w-72 sm:w-80"
              : "h-[540px] max-h-[82vh] w-[94vw] sm:w-[410px]"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-cyan-900/40 bg-gradient-to-r from-slate-900 via-blue-950/80 to-slate-900 px-3.5 py-2.5">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-cyan-600 to-blue-600 shadow-sm text-white">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                </svg>
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400" />
              </div>

              <div>
                <div className="flex items-center gap-1.5 leading-none">
                  <h3 className="text-xs font-bold text-white tracking-wide">
                    RISU Campus Assistant
                  </h3>
                  <span className="rounded bg-cyan-950/80 border border-cyan-500/30 px-1 py-0.2 text-[9px] font-bold text-cyan-300">
                    Bhilai
                  </span>
                </div>
                <p className="text-[10px] text-cyan-200/70 mt-0.5">
                  Peer-to-Peer Marketplace Concierge
                </p>
              </div>
            </div>

            {/* Header Controls */}
            <div className="flex items-center gap-1">
              {/* Clear History */}
              {!isMinimized && (
                <button
                  onClick={handleClearHistory}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-cyan-300 transition"
                  title="Clear conversation"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                  </svg>
                </button>
              )}

              {/* Minimize Toggle */}
              <button
                onClick={() => setIsMinimized((prev) => !prev)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-cyan-300 transition"
                title={isMinimized ? "Expand" : "Minimize"}
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {isMinimized ? (
                    <polyline points="18 15 12 9 6 15" />
                  ) : (
                    <line x1="5" y1="12" x2="19" y2="12" />
                  )}
                </svg>
              </button>

              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-red-950/50 hover:text-red-400 transition"
                title="Close Assistant"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages Container (Hidden when minimized) */}
          {!isMinimized && (
            <>
              <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5 text-xs scrollbar-thin scrollbar-thumb-slate-800">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    {/* Message Bubble */}
                    <div
                      className={`relative max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                        msg.sender === "user"
                          ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-br-xs font-medium"
                          : "bg-slate-900/90 border border-slate-800 text-slate-200 rounded-bl-xs"
                      }`}
                    >
                      {/* Markdown-style rendering for bold and bullets */}
                      <div className="space-y-1.5 whitespace-pre-wrap">
                        {msg.text.split("\n\n").map((para, i) => (
                          <p key={i}>
                            {para.split("\n").map((line, j) => {
                              // Replace bold markdown **text**
                              const parts = line.split(/(\*\*.*?\*\*)/g);
                              return (
                                <span key={j} className="block">
                                  {parts.map((part, k) => {
                                    if (part.startsWith("**") && part.endsWith("**")) {
                                      return (
                                        <strong key={k} className="text-cyan-300 font-semibold">
                                          {part.slice(2, -2)}
                                        </strong>
                                      );
                                    }
                                    return part;
                                  })}
                                </span>
                              );
                            })}
                          </p>
                        ))}
                      </div>

                      {/* Timestamp */}
                      <span
                        className={`mt-1 block text-[9px] text-right ${
                          msg.sender === "user" ? "text-cyan-100/70" : "text-slate-400"
                        }`}
                      >
                        {msg.timestamp}
                      </span>
                    </div>

                    {/* Quick suggestion chips (if present on welcome or prompt) */}
                    {msg.quickChips && msg.quickChips.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[95%]">
                        {msg.quickChips.map((chip, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSend(chip)}
                            className="rounded-full border border-cyan-500/30 bg-cyan-950/40 px-2.5 py-1 text-[11px] font-medium text-cyan-200 hover:border-cyan-400 hover:bg-cyan-900/60 transition active:scale-95 text-left"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Interactive Product Recommendation Cards */}
                    {msg.products && msg.products.length > 0 && (
                      <div className="mt-2.5 w-full space-y-1.5">
                        <span className="text-[10px] font-semibold text-cyan-400 uppercase tracking-wider flex items-center gap-1">
                          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                            <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
                          </svg>
                          Matching Campus Listings ({msg.products.length})
                        </span>

                        <div className="grid grid-cols-1 gap-2">
                          {msg.products.map((p) => (
                            <div
                              key={p._id}
                              onClick={() => handleProductClick(p._id)}
                              className="group flex items-center justify-between gap-2.5 rounded-xl border border-slate-800 bg-slate-900/90 p-2 transition hover:border-cyan-500/50 hover:bg-slate-850 cursor-pointer shadow-xs"
                            >
                              {/* Product Thumbnail */}
                              <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-slate-800 border border-slate-700">
                                {p.images && p.images[0] ? (
                                  <img
                                    src={p.images[0]}
                                    alt={p.title}
                                    className="h-full w-full object-cover group-hover:scale-105 transition"
                                  />
                                ) : (
                                  <div className="flex h-full w-full items-center justify-center text-slate-500 text-xs">
                                    📦
                                  </div>
                                )}
                              </div>

                              {/* Details */}
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-semibold text-slate-100 group-hover:text-cyan-300 transition">
                                  {p.title}
                                </p>
                                <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                                  <span className="capitalize text-slate-300">
                                    {p.condition}
                                  </span>
                                  {p.location && (
                                    <>
                                      <span>•</span>
                                      <span className="truncate max-w-[110px]">
                                        {p.location}
                                      </span>
                                    </>
                                  )}
                                </div>
                              </div>

                              {/* Price & Action */}
                              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                                <span className="text-xs font-bold text-cyan-400">
                                  ₹{p.price}
                                </span>
                                <span className="rounded bg-cyan-950 border border-cyan-500/30 px-1.5 py-0.5 text-[9px] font-semibold text-cyan-300 group-hover:bg-cyan-500 group-hover:text-slate-950 transition">
                                  View
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {/* Loading Indicator */}
                {loading && (
                  <div className="flex items-center gap-2 text-cyan-400 text-xs py-1">
                    <div className="flex space-x-1">
                      <div className="h-2 w-2 rounded-full bg-cyan-400 animate-bounce" />
                      <div className="h-2 w-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
                      <div className="h-2 w-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" />
                    </div>
                    <span className="text-[11px] text-slate-400">
                      Searching RISU marketplace...
                    </span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="border-t border-slate-800 bg-slate-900/90 p-2.5">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex items-center gap-1.5"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask RISU Assistant (e.g. drafter, cycle, safe spots)..."
                    disabled={loading}
                    className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder-slate-400 focus:border-cyan-400 focus:outline-hidden focus:ring-1 focus:ring-cyan-400/50 transition disabled:opacity-60"
                  />

                  <button
                    type="submit"
                    disabled={!input.trim() || loading}
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-xs transition hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
                    title="Send message"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </button>
                </form>

                <div className="mt-1 flex items-center justify-between px-1 text-[9px] text-slate-400">
                  <span>Rungta International Skills University</span>
                  <span className="text-cyan-400/80 font-medium">Peer Exchange AI</span>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </aside>
  );
}
