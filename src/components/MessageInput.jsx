import React, { useRef, useState } from 'react';
import EmojiPicker from './EmojiPicker';

function MessageInput({ onSend }) {
  const [text, setText] = useState('');
  const [emojiOpen, setEmojiOpen] = useState(false);
  const imageRef = useRef(null);

  const submit = (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    onSend({ text: text.trim() });
    setText('');
    setEmojiOpen(false);
  };

  const handleImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    onSend({ text: '', image: previewUrl });
    event.target.value = '';
  };

  return (
    <div className="border-t border-white/10 bg-telegram-panel px-4 py-3">
      <form onSubmit={submit} className="relative flex items-center gap-2">
        <button
          type="button"
          onClick={() => setEmojiOpen((prev) => !prev)}
          className="rounded-full p-2 text-xl text-white/80 transition hover:bg-white/10"
          aria-label="Toggle emoji picker"
        >
          😊
        </button>

        {emojiOpen ? (
          <EmojiPicker
            onSelect={(emoji) => setText((prev) => prev + emoji)}
            onClose={() => setEmojiOpen(false)}
          />
        ) : null}

        <button
          type="button"
          onClick={() => imageRef.current?.click()}
          className="rounded-full p-2 text-lg text-white/80 transition hover:bg-white/10"
          aria-label="Attach image"
          title="Attach image"
        >
          📎
        </button>

        <input
          ref={imageRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImage}
        />

        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Write a message..."
          className="flex-1 rounded-full bg-white/10 px-4 py-2 text-sm text-white placeholder:text-white/60 outline-none focus:ring-2 focus:ring-telegram-accent"
        />

        <button
          type="submit"
          className="rounded-full bg-telegram-accent px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
        >
          Send
        </button>
      </form>
    </div>
  );
}

export default MessageInput;
