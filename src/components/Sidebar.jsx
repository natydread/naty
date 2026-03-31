import React from 'react';

function Sidebar({ chats, activeId, onSelect }) {
  return (
    <aside className="hidden h-screen w-80 flex-shrink-0 border-r border-white/10 bg-telegram-panel md:flex md:flex-col">
      <div className="border-b border-white/10 p-4">
        <input
          type="text"
          placeholder="Search"
          className="w-full rounded-full bg-white/10 px-4 py-2 text-sm text-white placeholder:text-white/60 outline-none focus:ring-2 focus:ring-telegram-accent"
          readOnly
        />
      </div>

      <div className="overflow-y-auto px-2 py-3">
        {chats.map((chat) => {
          const isActive = chat.id === activeId;
          return (
            <button
              key={chat.id}
              onClick={() => onSelect(chat.id)}
              className={`mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition ${
                isActive ? 'bg-telegram-accent/30' : 'hover:bg-white/10'
              }`}
            >
              <img
                src={chat.avatar}
                alt={chat.name}
                className="h-11 w-11 rounded-full object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{chat.name}</p>
                <p className="truncate text-xs text-white/60">{chat.preview}</p>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

export default Sidebar;
