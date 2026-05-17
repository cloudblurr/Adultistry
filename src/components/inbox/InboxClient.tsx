"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle, Send, Phone, Video, Lock, Image as ImageIcon,
  Mic, Play, ArrowLeft, Circle, Sparkles, Clock, ChevronRight,
  Unlock, Gift, FileText, PhoneIncoming, VideoIcon,
} from "lucide-react";

/* ── Mock Data (replace with Supabase Real-Time) ────── */

type MessageType = "text" | "audio" | "video" | "content-unlock" | "request" | "system";

type Message = {
  id: string;
  type: MessageType;
  content: string;
  timestamp: string;
  fromCreator: boolean;
  contentPreview?: { title: string; thumb: [string, string]; priceCents?: number; unlocked?: boolean };
  audioDuration?: string;
  videoDuration?: string;
};

type Thread = {
  id: string;
  subject: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  hasMedia?: boolean;
  hasUnlock?: boolean;
  online?: boolean;
  avatar?: string;
};

const mockThreads: Thread[] = [
  { id: "t-1", subject: "Xanna", lastMessage: "Your exclusive content is ready to view!", timestamp: "Just now", unread: true, hasUnlock: true, online: true },
  { id: "t-2", subject: "Xanna", lastMessage: "Here's the voice note you requested...", timestamp: "2h ago", unread: true, hasMedia: true, online: true },
  { id: "t-3", subject: "Xanna", lastMessage: "Thanks for the support! You're amazing.", timestamp: "Yesterday", unread: false, online: true },
  { id: "t-4", subject: "Xanna", lastMessage: "Live session this Saturday at 9 PM — mark your calendar!", timestamp: "Mar 20", unread: false },
  { id: "t-5", subject: "Xanna", lastMessage: "New content dropping soon. Stay tuned!", timestamp: "Mar 18", unread: false },
];

const mockMessages: Record<string, Message[]> = {
  "t-1": [
    { id: "m-1", type: "system", content: "Conversation started", timestamp: "Mar 15, 10:00 AM", fromCreator: true },
    { id: "m-2", type: "text", content: "Hey! Welcome to my exclusive space. So glad you're here.", timestamp: "Mar 15, 10:02 AM", fromCreator: true },
    { id: "m-3", type: "text", content: "Thank you! Excited to be part of this.", timestamp: "Mar 15, 10:05 AM", fromCreator: false },
    { id: "m-4", type: "content-unlock", content: "I made this just for my top subscribers. Enjoy!", timestamp: "Today, 3:42 PM", fromCreator: true, contentPreview: { title: "Exclusive Studio Session", thumb: ["#6b21a8", "#1e1b4b"], priceCents: 0, unlocked: true } },
    { id: "m-5", type: "text", content: "Your exclusive content is ready to view!", timestamp: "Today, 3:42 PM", fromCreator: true },
  ],
  "t-2": [
    { id: "m-6", type: "text", content: "You asked for a personal voice note — here it is!", timestamp: "2h ago", fromCreator: true },
    { id: "m-7", type: "audio", content: "Voice message", timestamp: "2h ago", fromCreator: true, audioDuration: "1:42" },
    { id: "m-8", type: "text", content: "Here's the voice note you requested...", timestamp: "2h ago", fromCreator: true },
  ],
  "t-3": [
    { id: "m-9", type: "text", content: "Just sent a tip! Love the content.", timestamp: "Yesterday, 4:30 PM", fromCreator: false },
    { id: "m-10", type: "text", content: "Thanks for the support! You're amazing.", timestamp: "Yesterday, 4:35 PM", fromCreator: true },
    { id: "m-11", type: "content-unlock", content: "As a thank you, here's something special.", timestamp: "Yesterday, 4:36 PM", fromCreator: true, contentPreview: { title: "Thank You Collection", thumb: ["#7c2d12", "#1c1917"], priceCents: 1999, unlocked: false } },
  ],
};

const mockRequests = [
  { id: "r-1", title: "Custom photoshoot request", status: "pending", priceCents: 4999, date: "Today" },
  { id: "r-2", title: "Personal birthday video", status: "completed", priceCents: 2999, date: "Mar 12" },
  { id: "r-3", title: "Voice recording request", status: "in-progress", priceCents: 1499, date: "Mar 8" },
];

/* ── Component ──────────────────────────────────────── */

export default function InboxClient() {
  const [activeThread, setActiveThread] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"messages" | "requests">("messages");
  const [messageInput, setMessageInput] = useState("");
  const [showCallUI, setShowCallUI] = useState<"audio" | "video" | null>(null);

  const currentMessages = activeThread ? (mockMessages[activeThread] || []) : [];
  const currentThread = mockThreads.find((t) => t.id === activeThread);

  const statusColor = (status: string) => {
    switch (status) {
      case "pending": return "text-[var(--amber)]";
      case "in-progress": return "text-[var(--accent)]";
      case "completed": return "text-[var(--emerald)]";
      default: return "text-[var(--ink-faint)]";
    }
  };

  return (
    <div className="animate-fade-in h-[calc(100vh-10rem)] flex flex-col">
      {/* ── Header ─────────────────────────────────────── */}
      <header className="flex items-center justify-between pb-4 border-b border-[var(--glass-border)]">
        <div className="flex items-center gap-3">
          {activeThread && (
            <button onClick={() => setActiveThread(null)} className="p-1.5 rounded-lg hover:bg-[var(--bg-raised)] transition-colors md:hidden">
              <ArrowLeft size={18} />
            </button>
          )}
          <div>
            <p className="eyebrow mb-0.5">Direct Messages</p>
            <h1 className="text-2xl font-bold tracking-tight">Inbox</h1>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("messages")}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${activeTab === "messages" ? "bg-[var(--accent)] text-[var(--bg-base)]" : "glass-card text-[var(--ink-muted)] hover:text-[var(--ink)]"}`}
          >
            Messages
          </button>
          <button
            onClick={() => setActiveTab("requests")}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${activeTab === "requests" ? "bg-[var(--accent)] text-[var(--bg-base)]" : "glass-card text-[var(--ink-muted)] hover:text-[var(--ink)]"}`}
          >
            Requests
          </button>
        </div>
      </header>

      {activeTab === "requests" ? (
        /* ── Requests Tab ──────────────────────────────── */
        <div className="flex-1 overflow-y-auto pt-4 space-y-3">
          <div className="flex items-center gap-2 mb-3">
            <FileText size={14} className="text-[var(--accent)]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">Content Requests</span>
          </div>
          {mockRequests.map((req) => (
            <div key={req.id} className="glass-card p-4 hover:border-[var(--accent)]/20 transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-semibold">{req.title}</h3>
                  <p className="text-xs text-[var(--ink-faint)] mt-0.5">{req.date}</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-[var(--accent)]">${(req.priceCents / 100).toFixed(2)}</span>
                  <p className={`text-[10px] font-medium uppercase ${statusColor(req.status)}`}>{req.status}</p>
                </div>
              </div>
            </div>
          ))}
          <button className="w-full glass-card p-4 text-center hover:border-[var(--accent)]/20 transition-colors group">
            <Sparkles size={16} className="mx-auto text-[var(--accent)] mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold text-[var(--accent)]">New Content Request</span>
            <p className="text-[10px] text-[var(--ink-faint)] mt-0.5">Ask for personalized content</p>
          </button>
        </div>
      ) : activeThread ? (
        /* ── Conversation View ──────────────────────────── */
        <div className="flex-1 flex flex-col min-h-0">
          {/* Thread header */}
          <div className="flex items-center justify-between py-3 border-b border-[var(--glass-border)]">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--rose)] flex items-center justify-center text-xs font-bold text-white">X</div>
                {currentThread?.online && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[var(--emerald)] border-2 border-[var(--bg-surface)]" />
                )}
              </div>
              <div>
                <p className="text-sm font-semibold">{currentThread?.subject}</p>
                <p className="text-[10px] text-[var(--emerald)]">Online now</p>
              </div>
            </div>
            <div className="flex gap-1.5">
              <button onClick={() => setShowCallUI("audio")} className="p-2 rounded-lg hover:bg-[var(--bg-raised)] transition-colors text-[var(--ink-muted)] hover:text-[var(--accent)]">
                <Phone size={16} />
              </button>
              <button onClick={() => setShowCallUI("video")} className="p-2 rounded-lg hover:bg-[var(--bg-raised)] transition-colors text-[var(--ink-muted)] hover:text-[var(--accent)]">
                <Video size={16} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto py-4 space-y-3">
            {currentMessages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.fromCreator ? "justify-start" : "justify-end"}`}>
                {msg.type === "system" ? (
                  <div className="w-full text-center">
                    <span className="text-[10px] text-[var(--ink-faint)] bg-[var(--bg-raised)] px-3 py-1 rounded-full">{msg.content}</span>
                  </div>
                ) : msg.type === "content-unlock" ? (
                  <div className={`max-w-[80%] ${msg.fromCreator ? "" : "ml-auto"}`}>
                    <div className="glass-card p-3 border-[var(--accent)]/20">
                      <div className="flex items-center gap-2 mb-2">
                        {msg.contentPreview?.unlocked ? <Unlock size={12} className="text-[var(--emerald)]" /> : <Lock size={12} className="text-[var(--accent)]" />}
                        <span className="text-[10px] font-semibold text-[var(--accent)]">
                          {msg.contentPreview?.unlocked ? "Content Unlocked" : "Locked Content"}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <div className="w-12 h-12 rounded-lg shrink-0" style={{ background: `linear-gradient(135deg, ${msg.contentPreview?.thumb[0]}, ${msg.contentPreview?.thumb[1]})` }} />
                        <div>
                          <p className="text-xs font-medium">{msg.contentPreview?.title}</p>
                          <p className="text-[10px] text-[var(--ink-faint)]">{msg.content}</p>
                          {!msg.contentPreview?.unlocked && msg.contentPreview?.priceCents && (
                            <button className="mt-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-[var(--accent)] text-[var(--bg-base)]">
                              Unlock — ${(msg.contentPreview.priceCents / 100).toFixed(2)}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                    <p className="text-[9px] text-[var(--ink-faint)] mt-1 px-1">{msg.timestamp}</p>
                  </div>
                ) : msg.type === "audio" ? (
                  <div className={`max-w-[75%] ${msg.fromCreator ? "" : "ml-auto"}`}>
                    <div className={`rounded-2xl p-3 ${msg.fromCreator ? "bg-[var(--bg-raised)]" : "bg-[var(--accent-dim)]"}`}>
                      <div className="flex items-center gap-2">
                        <button className="w-8 h-8 rounded-full bg-[var(--accent)] flex items-center justify-center shrink-0">
                          <Play size={12} className="text-[var(--bg-base)] ml-0.5" />
                        </button>
                        <div className="flex-1">
                          <div className="h-1.5 rounded-full bg-[var(--glass-border)] overflow-hidden">
                            <div className="h-full w-1/3 rounded-full bg-[var(--accent)]" />
                          </div>
                          <p className="text-[10px] text-[var(--ink-faint)] mt-1">{msg.audioDuration}</p>
                        </div>
                      </div>
                    </div>
                    <p className="text-[9px] text-[var(--ink-faint)] mt-1 px-1">{msg.timestamp}</p>
                  </div>
                ) : (
                  <div className={`max-w-[75%] ${msg.fromCreator ? "" : "ml-auto"}`}>
                    <div className={`rounded-2xl px-4 py-2.5 ${msg.fromCreator ? "bg-[var(--bg-raised)]" : "bg-[var(--accent)] text-[var(--bg-base)]"}`}>
                      <p className="text-sm">{msg.content}</p>
                    </div>
                    <p className="text-[9px] text-[var(--ink-faint)] mt-1 px-1">{msg.timestamp}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="border-t border-[var(--glass-border)] pt-3 pb-1">
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg hover:bg-[var(--bg-raised)] text-[var(--ink-muted)] transition-colors">
                <ImageIcon size={18} />
              </button>
              <button className="p-2 rounded-lg hover:bg-[var(--bg-raised)] text-[var(--ink-muted)] transition-colors">
                <Mic size={18} />
              </button>
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Type a message..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--glass-border)] text-sm placeholder:text-[var(--ink-faint)] focus:outline-none focus:border-[var(--accent)]/30"
                />
              </div>
              <button className="p-2.5 rounded-xl bg-[var(--accent)] text-[var(--bg-base)] hover:brightness-110 transition-all">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* ── Thread List ────────────────────────────────── */
        <div className="flex-1 overflow-y-auto pt-4 space-y-2">
          {mockThreads.map((thread) => (
            <button
              key={thread.id}
              onClick={() => setActiveThread(thread.id)}
              className="w-full glass-card p-4 text-left hover:border-[var(--accent)]/20 transition-colors group"
            >
              <div className="flex items-start gap-3">
                <div className="relative shrink-0">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--rose)] flex items-center justify-center text-sm font-bold text-white">X</div>
                  {thread.online && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[var(--emerald)] border-2 border-[var(--bg-surface)]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <h3 className="text-sm font-semibold">{thread.subject}</h3>
                    <span className="text-[10px] text-[var(--ink-faint)] shrink-0">{thread.timestamp}</span>
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] truncate">{thread.lastMessage}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    {thread.hasUnlock && (
                      <span className="flex items-center gap-0.5 text-[9px] text-[var(--accent)] font-medium">
                        <Gift size={9} /> Content
                      </span>
                    )}
                    {thread.hasMedia && (
                      <span className="flex items-center gap-0.5 text-[9px] text-[var(--ink-faint)]">
                        <Mic size={9} /> Audio
                      </span>
                    )}
                    {thread.unread && (
                      <span className="ml-auto w-2 h-2 rounded-full bg-[var(--accent)]" />
                    )}
                  </div>
                </div>
                <ChevronRight size={14} className="text-[var(--ink-faint)] shrink-0 self-center group-hover:text-[var(--accent)] transition-colors" />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* ── Incoming Call UI ────────────────────────────── */}
      <AnimatePresence>
        {showCallUI && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="text-center"
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--rose)] flex items-center justify-center mx-auto mb-6 ring-4 ring-[var(--accent)]/20 animate-pulse">
                <span className="text-2xl font-bold text-white">X</span>
              </div>
              <h2 className="text-xl font-bold mb-1">Xanna</h2>
              <p className="text-sm text-[var(--ink-muted)] mb-1">
                {showCallUI === "video" ? "Incoming Video Call" : "Incoming Audio Call"}
              </p>
              <p className="text-xs text-[var(--ink-faint)] mb-8 flex items-center justify-center gap-1">
                {showCallUI === "video" ? <VideoIcon size={12} /> : <PhoneIncoming size={12} />}
                Inbound only • Creator initiated
              </p>

              <div className="flex items-center justify-center gap-6">
                <button
                  onClick={() => setShowCallUI(null)}
                  className="w-14 h-14 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400 hover:bg-red-500/30 transition-colors"
                >
                  <Phone size={20} className="rotate-[135deg]" />
                </button>
                <button
                  onClick={() => setShowCallUI(null)}
                  className="w-14 h-14 rounded-full bg-[var(--emerald)]/20 border border-[var(--emerald)]/30 flex items-center justify-center text-[var(--emerald)] hover:bg-[var(--emerald)]/30 transition-colors"
                >
                  {showCallUI === "video" ? <Video size={20} /> : <Phone size={20} />}
                </button>
              </div>

              <p className="text-[10px] text-[var(--ink-faint)] mt-6">Calls are inbound only — initiated by the creator</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
