import React from 'react';
import MessageInput from './MessageInput';

function Bubble({ message }) {
  const outgoing = message.sender === 'me';

  return (
    <div className={`mb-2 flex ${outgoing ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`relative max-w-[80%] rounded-2xl px-3 py-2 text-sm shadow-sm md:max-w-[60%] ${
          outgoing ? 'bg-telegram-outgoing text-slate-900' : 'bg-telegram-incoming text-slate-900'
        }`}
      >
        <div
          className={`absolute bottom-0 h-0 w-0 border-y-[8px] border-y-transparent ${
            outgoing
              ? 'right-[-6px] border-l-[8px] border-l-telegram-outgoing'
              : 'left-[-6px] border-r-[8px] border-r-telegram-incoming'
          }`}
        />

        {message.image ? (
          <img
            src={message.image}
            alt="Shared"
            className="mb-2 max-h-64 w-full rounded-lg object-cover"
          />
        ) : null}

        {message.text ? <p className="pr-12">{message.text}</p> : null}

        <p className="mt-1 text-right text-[11px] text-slate-500">
          {message.time} {outgoing ? '✓✓' : ''}
        </p>
      </div>
    </div>
  );
}

function ChatWindow({ friend, messages, onSend }) {
  return (
    <section className="flex h-screen min-w-0 flex-1 flex-col">
      <header className="flex items-center gap-3 border-b border-white/10 bg-telegram-panel px-4 py-3">
        <img src={friend.avatar} alt={friend.name} className="h-10 w-10 rounded-full object-cover" />
        <div>
          <h1 className="text-sm font-semibold text-white">{friend.name}</h1>
          <p className="text-xs text-emerald-300">{friend.status}</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto bg-chat-pattern bg-pattern bg-pattern px-4 py-4">
        {messages.map((message) => (
          <Bubble key={message.id} message={message} />
        ))}
      </div>

      <MessageInput onSend={onSend} />
    </section>
  );
}

export default ChatWindow;
