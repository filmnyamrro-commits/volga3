import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { PLAYER_COLOR_THEMES } from '../data/gameData';
import { ChatMessage, PlayerId } from '../types/game';

interface MultiplayerChatPanelProps {
  messages: ChatMessage[];
  localPlayerId: PlayerId | null;
  roomCode?: string;
  variant?: 'lobby' | 'sidebar';
  onSendMessage: (text: string) => void;
}

const QUICK_PHRASES = ['Meow!', 'Good luck!', 'Whoa!', 'GG!'];

function formatTime(timestamp: number): string {
  const date = new Date(timestamp);
  const hours = date.getHours().toString().padStart(2, '0');
  const mins = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${mins}`;
}

export const MultiplayerChatPanel: React.FC<MultiplayerChatPanelProps> = ({
  messages,
  localPlayerId,
  roomCode,
  variant = 'sidebar',
  onSendMessage,
}) => {
  const [draft, setDraft] = useState('');
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    onSendMessage(cleaned);
    setDraft('');
  };

  const handleQuickSend = (phrase: string) => {
    onSendMessage(phrase);
  };

  const isLobby = variant === 'lobby';

  return (
    <div
      className={`rounded-3xl bg-white/95 border-purple-200 flex flex-col gap-2.5 ${
        isLobby
          ? 'border-2 p-3.5 bg-purple-50/50'
          : 'border-3 p-3.5 shadow-[0_12px_30px_rgba(109,40,217,0.1)]'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-display font-bold text-sm text-[#241645]">
          <MessageCircle className="w-4 h-4 text-purple-600 shrink-0" />
          <span>Room Chat</span>
        </div>
        <div className="text-[11px] font-extrabold text-purple-700 tabular-nums">
          {roomCode ? `Room ${roomCode} · ` : ''}
          {messages.length} {messages.length === 1 ? 'msg' : 'msgs'}
        </div>
      </div>

      {/* Message Viewport */}
      <div
        ref={listRef}
        aria-live="polite"
        className={`rounded-2xl bg-purple-50/60 border border-purple-200/80 p-2.5 overflow-y-auto space-y-2 ${
          isLobby ? 'h-36' : 'h-52'
        }`}
      >
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-center px-3">
            <p className="text-xs font-bold text-slate-500">
              Say hi to your nearby lab teammates!
            </p>
          </div>
        ) : (
          messages.map((msg) => {
            if (msg.isSystem) {
              return (
                <div
                  key={msg.id}
                  className="text-[11px] font-bold italic text-purple-700/85 text-center py-0.5 px-2"
                >
                  {msg.text}
                </div>
              );
            }

            const isSelf = localPlayerId !== null && msg.senderId === localPlayerId;
            const theme = PLAYER_COLOR_THEMES[msg.senderColorKey] ?? PLAYER_COLOR_THEMES.purple;

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isSelf ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl border px-3 py-1.5 ${
                    isSelf
                      ? 'bg-gradient-to-br from-purple-600 to-violet-600 border-purple-700 text-white'
                      : `${theme.cardBg} ${theme.cardBorder} text-[#241645]`
                  }`}
                >
                  <div
                    className={`flex items-center justify-between gap-2 text-[10px] font-extrabold mb-0.5 ${
                      isSelf ? 'text-purple-100' : 'text-purple-800'
                    }`}
                  >
                    <span className="truncate">{isSelf ? 'You' : msg.senderName}</span>
                    <span className="tabular-nums opacity-80 shrink-0">
                      {formatTime(msg.timestamp)}
                    </span>
                  </div>
                  <p className="text-xs font-bold leading-snug break-words">{msg.text}</p>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Quick Replies */}
      <div className="flex items-center gap-1.5 overflow-x-auto">
        {QUICK_PHRASES.map((phrase) => (
          <button
            key={phrase}
            type="button"
            onClick={() => handleQuickSend(phrase)}
            className="min-h-[40px] px-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 active:scale-[0.98] border border-purple-200 text-xs font-display font-bold text-purple-900 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-purple-400"
          >
            {phrase}
          </button>
        ))}
      </div>

      {/* Message Form */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <label htmlFor={`chat-input-${variant}`} className="sr-only">
          Chat message
        </label>
        <input
          id={`chat-input-${variant}`}
          type="text"
          maxLength={160}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Chat with players..."
          className="flex-1 min-w-0 min-h-[42px] rounded-xl bg-white border-2 border-purple-200 px-3 text-xs sm:text-sm font-bold text-[#241645] placeholder:text-slate-400 focus:outline-none focus:border-purple-500"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="min-h-[42px] px-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-pink-500 text-white font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 border-b-2 border-purple-900 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-purple-400"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Send</span>
        </button>
      </form>
    </div>
  );
};
