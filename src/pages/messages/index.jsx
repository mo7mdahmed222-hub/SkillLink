import { useMemo, useState } from 'react';
import {
  Search, Send, Paperclip, MoreVertical, Phone, Video,
  CheckCheck, ArrowLeft, MessageCircle
} from 'lucide-react';
import './index.css';

const initialChats = [
  {
    id: 1,
    name: 'Ahmed Hassan',
    role: 'Client',
    avatar: 'AH',
    color: 'blue',
    online: true,
    project: 'React Frontend Website',
    unread: 2,
    messages: [
      { id: 1, text: 'Hi Mohamed! How are you?', time: '10:30 AM', mine: false },
      { id: 2, text: "I'm doing great, thanks! How can I help you?", time: '10:32 AM', mine: true },
      { id: 3, text: 'I checked your profile and I really like your work.', time: '10:35 AM', mine: false },
      { id: 4, text: 'Thank you! I would love to hear more about the project.', time: '10:36 AM', mine: true },
      { id: 5, text: 'Can you build a responsive dashboard using React?', time: '10:40 AM', mine: false },
      { id: 6, text: 'Absolutely! I have experience building dashboards with React.', time: '10:42 AM', mine: true },
      { id: 7, text: 'That sounds great. Can we discuss the requirements?', time: '10:45 AM', mine: false },
    ],
  },
  {
    id: 2,
    name: 'Sarah Mohamed',
    role: 'Client',
    avatar: 'SM',
    color: 'pink',
    online: true,
    project: 'UI Design Project',
    unread: 0,
    messages: [
      { id: 1, text: 'Hello! I saw your portfolio.', time: 'Yesterday', mine: false },
      { id: 2, text: 'I would be happy to share more details.', time: 'Yesterday', mine: true },
      { id: 3, text: 'Perfect, thank you!', time: 'Yesterday', mine: false },
    ],
  },
  {
    id: 3,
    name: 'Omar Khaled',
    role: 'Client',
    avatar: 'OK',
    color: 'green',
    online: false,
    project: 'Landing Page Development',
    unread: 0,
    messages: [
      { id: 1, text: 'When can you start working on the landing page?', time: 'Mon', mine: false },
      { id: 2, text: 'I can start this week.', time: 'Mon', mine: true },
    ],
  },
  {
    id: 4,
    name: 'Mariam Ali',
    role: 'Client',
    avatar: 'MA',
    color: 'purple',
    online: false,
    project: 'Mobile App Design',
    unread: 1,
    messages: [
      { id: 1, text: 'Please check the latest design files.', time: 'Sun', mine: false },
    ],
  },
];

export default function Messages() {
  const [chats, setChats] = useState(initialChats);
  const [activeId, setActiveId] = useState(1);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');
  const [mobileChatOpen, setMobileChatOpen] = useState(false);

  const activeChat = chats.find((chat) => chat.id === activeId);

  const filteredChats = useMemo(
    () => chats.filter((chat) =>
      chat.name.toLowerCase().includes(search.toLowerCase()) ||
      chat.project.toLowerCase().includes(search.toLowerCase())
    ),
    [chats, search]
  );

  const selectChat = (id) => {
    setActiveId(id);
    setMobileChatOpen(true);
    setChats((current) => current.map((chat) =>
      chat.id === id ? { ...chat, unread: 0 } : chat
    ));
  };

  const sendMessage = (event) => {
    event.preventDefault();
    const text = message.trim();
    if (!text) return;

    setChats((current) => current.map((chat) =>
      chat.id === activeId
        ? {
            ...chat,
            messages: [
              ...chat.messages,
              {
                id: Date.now(),
                text,
                time: new Date().toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                }),
                mine: true,
              },
            ],
          }
        : chat
    ));
    setMessage('');
  };

  return (
    <section className="messages-page">
      <div className="messages-heading">
        <div>
          <h1>Messages</h1>
          <p>Chat with clients and manage your conversations.</p>
        </div>
        <div className="messages-total">
          <MessageCircle size={17} />
          {chats.length} Conversations
        </div>
      </div>

      <div className={`messages-panel ${mobileChatOpen ? 'chat-open' : ''}`}>
        <aside className="conversations-sidebar">
          <div className="conversations-title">
            <h2>Inbox</h2>
            <span>{chats.reduce((sum, chat) => sum + chat.unread, 0)} unread</span>
          </div>

          <div className="conversation-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search conversations..."
            />
          </div>

          <div className="conversation-list">
            {filteredChats.map((chat) => {
              const lastMessage = chat.messages[chat.messages.length - 1];
              return (
                <button
                  type="button"
                  key={chat.id}
                  className={`conversation-item ${activeId === chat.id ? 'active' : ''}`}
                  onClick={() => selectChat(chat.id)}
                >
                  <div className={`chat-avatar ${chat.color}`}>
                    {chat.avatar}
                    {chat.online && <span className="online-dot" />}
                  </div>
                  <div className="conversation-info">
                    <div className="conversation-name-row">
                      <strong>{chat.name}</strong>
                      <small>{lastMessage?.time}</small>
                    </div>
                    <p>{lastMessage?.text}</p>
                    <span className="conversation-project">{chat.project}</span>
                  </div>
                  {chat.unread > 0 && <span className="unread-count">{chat.unread}</span>}
                </button>
              );
            })}
            {filteredChats.length === 0 && (
              <div className="empty-conversations">No conversations found.</div>
            )}
          </div>
        </aside>

        {activeChat ? (
          <div className="chat-area">
            <header className="chat-header">
              <button
                type="button"
                className="mobile-back"
                onClick={() => setMobileChatOpen(false)}
                aria-label="Back to conversations"
              >
                <ArrowLeft size={20} />
              </button>
              <div className={`chat-avatar ${activeChat.color}`}>
                {activeChat.avatar}
                {activeChat.online && <span className="online-dot" />}
              </div>
              <div className="chat-header-info">
                <strong>{activeChat.name}</strong>
                <span>{activeChat.online ? 'Online' : 'Offline'} · {activeChat.role}</span>
              </div>
              <div className="chat-actions">
                <button type="button" aria-label="Voice call"><Phone size={18} /></button>
                <button type="button" aria-label="Video call"><Video size={19} /></button>
                <button type="button" aria-label="More options"><MoreVertical size={19} /></button>
              </div>
            </header>

            <div className="chat-project-banner">
              <div>
                <span>PROJECT DISCUSSION</span>
                <strong>{activeChat.project}</strong>
              </div>
              <span className="project-status">In discussion</span>
            </div>

            <div className="chat-messages">
              <div className="chat-date-divider"><span>Today</span></div>
              {activeChat.messages.map((msg) => (
                <div key={msg.id} className={`message-row ${msg.mine ? 'mine' : 'theirs'}`}>
                  {!msg.mine && (
                    <div className={`message-avatar ${activeChat.color}`}>
                      {activeChat.avatar}
                    </div>
                  )}
                  <div className="message-content">
                    <div className="message-bubble">{msg.text}</div>
                    <div className="message-meta">
                      {msg.time}
                      {msg.mine && <CheckCheck size={14} />}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <form className="message-composer" onSubmit={sendMessage}>
              <button type="button" className="attach-button" aria-label="Attach file">
                <Paperclip size={19} />
              </button>
              <input
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Write your message..."
                aria-label="Write your message"
              />
              <button type="submit" className="send-button" disabled={!message.trim()}>
                <Send size={17} />
                <span>Send</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="no-chat-selected">Select a conversation to start chatting.</div>
        )}
      </div>
    </section>
  );
}
