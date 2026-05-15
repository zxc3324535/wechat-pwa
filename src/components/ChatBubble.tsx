import { Message } from '@/db';

interface ChatBubbleProps {
  msg: Message;
  avatar: string;
}

export default function ChatBubble({ msg, avatar }: ChatBubbleProps) {
  return (
    <div className={`message-row${msg.fromMe ? ' from-me' : ''}`}>
      <div className="message-avatar">
        {avatar.startsWith('data:') ? (
          <img src={avatar} alt="" />
        ) : (
          <span style={{ fontSize: 24 }}>{avatar}</span>
        )}
      </div>
      <div className="message-bubble">
        {msg.image && <img src={msg.image} alt="" />}
        {msg.text && <div className="msg-text">{msg.text}</div>}
      </div>
    </div>
  );
}
