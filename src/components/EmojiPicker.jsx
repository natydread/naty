import React from 'react';

const EMOJIS = ['😀', '😂', '😊', '😍', '🥹', '🎉', '💙', '🌍', '✨', '🤍'];

function EmojiPicker({ onSelect, onClose }) {
  return (
    <div className="absolute bottom-14 left-0 z-20 w-56 rounded-xl border border-white/15 bg-telegram-bg p-3 shadow-xl">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-white/60">Emoji</p>
        <button
          type="button"
          className="text-xs text-white/70 hover:text-white"
          onClick={onClose}
        >
          Close
        </button>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {EMOJIS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => onSelect(emoji)}
            className="rounded-md bg-white/5 py-1 text-lg transition hover:bg-white/15"
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
}

export default EmojiPicker;
