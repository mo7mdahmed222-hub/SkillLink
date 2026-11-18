import { useState, useRef, useEffect } from 'react';
import {
  Bot, Send, Sparkles, FileText, UserRound, Lightbulb,
  Copy, RotateCcw, Zap, MessageSquare, Plus
} from 'lucide-react';
import './index.css';

const suggestions = [
  {
    icon: FileText,
    title: 'Write a Proposal',
    description: 'Create a professional project proposal',
    prompt: 'Help me write a professional proposal for a React frontend development project.',
  },
  {
    icon: UserRound,
    title: 'Improve My Profile',
    description: 'Make your freelancer profile stand out',
    prompt: 'Help me improve my freelancer profile as a Frontend Developer.',
  },
  {
    icon: Lightbulb,
    title: 'Suggest Skills',
    description: 'Discover skills to grow your career',
    prompt: 'Suggest the most valuable skills I should learn as a Frontend Developer.',
  },
];

const createReply = (text) => {
  const lower = text.toLowerCase();

  if (lower.includes('proposal') || lower.includes('write') || lower.includes('offer')) {
    return `Here is a professional proposal you can customize:

**Hello,**

I would love to help you with your project. As a Frontend Developer, I have experience building responsive, modern, and user-friendly web applications.

**My approach:**
1. Understand your project requirements.
2. Build a clean and responsive interface.
3. Ensure smooth functionality across devices.
4. Test and refine the final result.

I am committed to delivering high-quality work and clear communication throughout the project.

**Looking forward to working with you!**

Best regards,
Mohamed Ahmed

*Tip: Customize this proposal with the client's name and specific project requirements before sending it.*`;
  }

  if (lower.includes('profile') || lower.includes('bio') || lower.includes('description')) {
    return `Let's make your profile more attractive!

**Suggested Profile Title:**
Frontend Developer | React.js Specialist | Responsive Web Design

**Suggested Profile Overview:**

I am a passionate Frontend Developer specializing in building modern, responsive, and user-friendly web applications.

I work with HTML, CSS, JavaScript, and React.js to transform ideas into engaging digital experiences.

**What I can help with:**
- Responsive website development
- React.js applications
- Landing pages
- UI implementation
- Website optimization

I focus on clean code, attention to detail, and delivering projects on time.

*Remember to add real projects and measurable achievements to make your profile stronger.*`;
  }

  if (lower.includes('skill') || lower.includes('learn') || lower.includes('career')) {
    return `Here are some valuable skills to develop as a Frontend Developer:

**Technical Skills**
1. React.js – Build dynamic user interfaces.
2. TypeScript – Write safer, scalable JavaScript.
3. Next.js – Build production-ready React applications.
4. Tailwind CSS – Create interfaces efficiently.
5. Git & GitHub – Manage your code and collaborate.

**Professional Skills**
- Communication with clients
- Time management
- Problem solving
- Writing clear project proposals

**My recommendation:** Start with TypeScript and Next.js after becoming comfortable with React.`;
  }

  return `That's a great question! I'm your SkillLink AI Assistant.

I can help you with:
- Writing professional project proposals.
- Improving your freelancer profile.
- Suggesting skills for your career.
- Preparing for client conversations.

Try choosing one of the suggestions or tell me more about what you need!`;
};

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      text: "Hey Mohamed! 👋 I'm your SkillLink AI Assistant.\n\nI'm here to help you grow as a freelancer. I can help you write proposals, improve your profile, and discover new skills.\n\nWhat would you like to work on today?",
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (value = input) => {
    const text = value.trim();
    if (!text || isTyping) return;

    setMessages((current) => [
      ...current,
      { id: Date.now(), role: 'user', text },
    ]);
    setInput('');
    setIsTyping(true);

    // Demo response. Replace with an API call when the backend is ready.
    setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          role: 'assistant',
          text: createReply(text),
        },
      ]);
      setIsTyping(false);
    }, 900);
  };

  const copyMessage = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert('Message copied!');
    } catch {
      alert('Could not copy this message.');
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: Date.now(),
        role: 'assistant',
        text: "Hey Mohamed! 👋 I'm your SkillLink AI Assistant.\n\nWhat would you like to work on today?",
      },
    ]);
    setInput('');
  };

  return (
    <section className="ai-page">
      <div className="ai-heading">
        <div>
          <div className="ai-title-row">
            <div className="ai-heading-icon"><Sparkles size={22} /></div>
            <h1>AI Assistant</h1>
            <span className="ai-beta">BETA</span>
          </div>
          <p>Your personal AI partner to help you succeed on SkillLink.</p>
        </div>
        <button className="ai-new-chat" onClick={resetChat}>
          <Plus size={17} /> New Chat
        </button>
      </div>

      <div className="ai-workspace">
        <div className="ai-chat-panel">
          <div className="ai-chat-top">
            <div className="ai-bot-avatar"><Bot size={23} /></div>
            <div>
              <strong>SkillLink Assistant</strong>
              <span><i /> AI Assistant · Demo Mode</span>
            </div>
            <button
              className="ai-reset-button"
              onClick={resetChat}
              title="Reset conversation"
              aria-label="Reset conversation"
            >
              <RotateCcw size={17} />
            </button>
          </div>

          <div className="ai-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`ai-message ${msg.role}`}>
                {msg.role === 'assistant' && (
                  <div className="ai-message-avatar"><Bot size={17} /></div>
                )}
                <div className="ai-message-content">
                  <div className="ai-message-label">
                    {msg.role === 'assistant' ? 'SkillLink AI' : 'You'}
                  </div>
                  <div className="ai-message-bubble">
                    {msg.text.split('\n').map((line, index) => {
                      const formatted = line.split(/(\*\*.*?\*\*)/g).map((part, i) =>
                        part.startsWith('**') && part.endsWith('**')
                          ? <strong key={i}>{part.slice(2, -2)}</strong>
                          : part
                      );
                      return <div key={index} className="ai-text-line">{formatted}</div>;
                    })}
                  </div>
                  {msg.role === 'assistant' && (
                    <button
                      className="ai-copy-button"
                      onClick={() => copyMessage(msg.text)}
                    >
                      <Copy size={13} /> Copy
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="ai-message assistant">
                <div className="ai-message-avatar"><Bot size={17} /></div>
                <div className="ai-typing">
                  <span /><span /><span />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            className="ai-input-area"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask me anything about freelancing..."
              aria-label="Message the AI assistant"
            />
            <button type="submit" disabled={!input.trim() || isTyping}>
              <Send size={18} />
            </button>
          </form>
          <p className="ai-disclaimer">AI responses are demo-generated and may not always be accurate.</p>
        </div>

        <aside className="ai-tools-panel">
          <div className="ai-tools-heading">
            <Sparkles size={18} />
            <h2>Quick Actions</h2>
          </div>
          <p>Choose a task and let AI help you get started.</p>

          <div className="ai-suggestions">
            {suggestions.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.title}
                  className="ai-suggestion-card"
                  onClick={() => sendMessage(item.prompt)}
                  disabled={isTyping}
                >
                  <div className="ai-suggestion-icon"><Icon size={19} /></div>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </div>
                  <span className="ai-suggestion-arrow">→</span>
                </button>
              );
            })}
          </div>

          <div className="ai-tips-card">
            <div className="ai-tip-icon"><Zap size={19} /></div>
            <strong>Pro Tip</strong>
            <p>Be specific when describing your project. The more details you provide, the more useful the suggestions will be.</p>
          </div>

          <div className="ai-usage-card">
            <MessageSquare size={17} />
            <div>
              <strong>AI Assistant</strong>
              <span>Demo experience · No tokens charged</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
