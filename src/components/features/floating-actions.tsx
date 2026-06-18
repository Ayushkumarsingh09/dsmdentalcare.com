"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  Calendar,
  Phone,
} from "lucide-react";
import { clinic } from "@/lib/data";
import { Button } from "@/components/ui/button";

const quickReplies = [
  "Schedule an appointment",
  "What insurance do you accept?",
  "Office hours",
  "Emergency dental care",
];

const botResponses: Record<string, string> = {
  "schedule an appointment":
    "I'd be happy to help! You can request an appointment online or call us at (515) 288-3543. Would you like me to take you to our booking form?",
  "what insurance do you accept?":
    "We accept and bill any dental insurance plan. We're in-network with Delta Dental, MetLife, Aetna, Cigna, and more. Would you like to check your specific plan?",
  "office hours":
    "Please call us at (515) 288-3543 for current office hours and availability. We also offer emergency appointments.",
  "emergency dental care":
    "For dental emergencies, please call us immediately at (515) 288-3543. Our team provides compassionate emergency care, even on short notice.",
};

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<
    { role: "bot" | "user"; text: string }[]
  >([
    {
      role: "bot",
      text: `Hi! I'm the ${clinic.shortName} assistant. How can I help you today?`,
    },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");

    const key = text.toLowerCase();
    const response =
      Object.entries(botResponses).find(([k]) => key.includes(k))?.[1] ||
      `Thanks for your message! For personalized assistance, please call us at ${clinic.phone} or use our appointment form.`;

    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: response }]);
    }, 800);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-36 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm bg-card rounded-2xl shadow-2xl border border-border/50 overflow-hidden sm:bottom-24"
          >
            <div className="bg-gradient-to-r from-primary to-secondary p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">
                    Dental Care Assistant
                  </p>
                  <p className="text-white/70 text-xs">AI-powered • Online</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white"
                aria-label="Close chat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="h-72 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm ${
                      msg.role === "user"
                        ? "bg-primary text-white rounded-br-md"
                        : "bg-muted text-foreground rounded-bl-md"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => sendMessage(reply)}
                  className="shrink-0 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>

            <div className="p-4 border-t border-border/50 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                placeholder="Type a message..."
                className="flex-1 h-10 px-4 rounded-full bg-muted text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <button
                onClick={() => sendMessage(input)}
                className="h-10 w-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-36 right-4 z-50 h-14 w-14 rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-xl shadow-primary/30 flex items-center justify-center sm:bottom-24"
        aria-label="Open chat assistant"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </motion.button>
    </>
  );
}

export function FloatingActions() {
  return (
  <>
    <Link
      href="#contact"
      className="fixed bottom-4 left-4 z-50 hidden sm:flex"
    >
      <Button size="lg" className="gap-2 shadow-xl shadow-primary/30">
        <Calendar className="h-5 w-5" />
        Book Appointment
      </Button>
    </Link>

    <a
      href={clinic.phoneHref}
      className="fixed bottom-4 right-4 z-40 sm:hidden"
    >
      <Button size="icon" className="h-14 w-14 rounded-full shadow-xl shadow-primary/30">
        <Phone className="h-6 w-6" />
      </Button>
    </a>
  </>
  );
}
