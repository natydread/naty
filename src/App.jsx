import React, { useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';

const friends = [
  {
    id: 'alex',
    name: 'Alex',
    status: 'online',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=140&q=80',
    preview: 'Can’t wait for your flight updates ✈️',
  },
  {
    id: 'maya',
    name: 'Maya',
    status: 'last seen 2 hours ago',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=140&q=80',
    preview: 'Photos from Tokyo looked unreal!',
  },
];

const starterMessages = [
  {
    id: 1,
    sender: 'alex',
    text: 'Hey! Did you land safely in Lisbon?',
    time: '10:42 PM',
  },
  {
    id: 2,
    sender: 'me',
    text: 'Just got to the Airbnb. It’s tiny but cozy, and the view is amazing 🌙',
    time: '10:45 PM',
  },
  {
    id: 3,
    sender: 'alex',
    text: 'Send pics tomorrow! We should do a call this weekend?',
    time: '10:46 PM',
  },
  {
    id: 4,
    sender: 'me',
    text: 'Absolutely. Saturday morning for me = your Friday night 😄',
    time: '10:48 PM',
  },
];

function App() {
  const [activeChatId, setActiveChatId] = useState('alex');
  const [messages, setMessages] = useState(starterMessages);

  const activeFriend = useMemo(
    () => friends.find((friend) => friend.id === activeChatId) ?? friends[0],
    [activeChatId],
  );

  const handleSend = ({ text, image }) => {
    const now = new Date();
    const time = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const newMessage = {
      id: crypto.randomUUID(),
      sender: 'me',
      text,
      image,
      time,
    };

    setMessages((prev) => [...prev, newMessage]);
  };

  return (
    <main className="flex h-screen w-full overflow-hidden">
      <Sidebar chats={friends} activeId={activeChatId} onSelect={setActiveChatId} />
      <ChatWindow friend={activeFriend} messages={messages} onSend={handleSend} />
    </main>
  );
}

export default App;
