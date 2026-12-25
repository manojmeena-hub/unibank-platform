'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MessageSquare, X, Send, ShieldCheck, ExternalLink } from 'lucide-react';
import { apiFetch, formatDateIN } from '@/lib/api';

interface Message {
  role: 'user' | 'assistant';
  text: string;
  sources?: Array<{ name: string; verifiedAt: string }>;
  suggestedLinks?: Array<{ label: string; href: string }>;
  disclaimer?: string;
}

const SUGGESTED_QUESTIONS = [
  'Which banks offer zero-balance accounts?',
  'What is minimum average balance?',
  'Which account is suitable for students?',
  'How do I apply?',
  'How do I track my application?',
];

export function AiAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: 'Namaste! I am the UniBank Assistant. Ask me about savings accounts, minimum balance, charges, eligibility, or how to track your application.',
    },
  ]);

  const sendQuestion = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const res = await apiFetch<{
        answer: string;
        sources: Array<{ name: string; verifiedAt: string }>;
        suggestedLinks: Array<{ label: string; href: string }>;
        disclaimer: string;
      }>('/assistant/ask', {
        method: 'POST',
        body: JSON.stringify({ question: trimmed }),
      });

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: res.answer,
          sources: res.sources,
          suggestedLinks: res.suggestedLinks,
          disclaimer: res.disclaimer,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'I could not reach the UniBank backend right now. Please make sure the API server is running or browse Explore Banks and FAQ directly.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-navy-700 px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-navy-600 focus:outline-none focus:ring-2 focus:ring-navy-700 focus:ring-offset-2"
        aria-label="Open UniBank Banking Assistant"
      >
        <MessageSquare className="h-5 w-5" />
        <span>Banking Help</span>
      </button>

      {/* Drawer */}
      {open && (
        <div className="fixed bottom-5 right-5 z-50 flex h-[540px] w-[calc(100vw-2.5rem)] max-w-md flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-navy-700 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-blue-200" />
              <div>
                <p className="text-sm font-semibold">UniBank AI Assistant</p>
                <p className="text-[11px] text-blue-100">Uses verified bank catalogue data</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded p-1 hover:bg-navy-600"
              aria-label="Close assistant"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-surface p-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`rounded-lg p-3 text-sm ${
                  m.role === 'user'
                    ? 'ml-8 bg-navy-700 text-white'
                    : 'mr-4 border border-gray-200 bg-white text-gray-800'
                }`}
              >
                <p className="whitespace-pre-line leading-relaxed">{m.text}</p>
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-2 border-t border-gray-100 pt-2 text-[11px] text-gray-500">
                    Source: {m.sources[0].name} (Verified: {formatDateIN(m.sources[0].verifiedAt)})
                  </div>
                )}
                {m.suggestedLinks && m.suggestedLinks.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.suggestedLinks.map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="inline-flex items-center gap-1 rounded bg-navy-50 px-2.5 py-1 text-xs font-medium text-navy-700 hover:bg-navy-100"
                      >
                        {l.label}
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="mr-8 rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-500">
                Checking verified banking data...
              </div>
            )}
          </div>

          {/* Suggested questions */}
          <div className="border-t border-gray-200 bg-white px-3 py-2">
            <p className="mb-1.5 text-[11px] font-medium text-gray-500">Quick questions:</p>
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuestion(q)}
                  className="shrink-0 rounded-full border border-gray-200 bg-surface px-3 py-1 text-xs text-gray-700 hover:border-navy-700 hover:text-navy-700"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="flex items-center gap-2 border-t border-gray-200 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a banking question..."
              className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-lg bg-navy-700 p-2.5 text-white hover:bg-navy-600 disabled:opacity-50"
              aria-label="Send question"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
