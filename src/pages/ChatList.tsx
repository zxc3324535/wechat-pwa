import { useNavigate } from 'react-router-dom';
import { useContactStore } from '@/store/contactStore';
import { useChatStore } from '@/store/chatStore';

function formatTime(ts: number): string {
  const d = new Date(ts);
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  if (isToday) {
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  if (d.toDateString() === yesterday.toDateString()) {
    return '昨天';
  }
  if (d.getFullYear() === now.getFullYear()) {
    return `${d.getMonth() + 1}/${d.getDate()}`;
  }
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
}

export default function ChatList() {
  const navigate = useNavigate();
  const contacts = useContactStore((s) => s.contacts);
  const messages = useChatStore((s) => s.messages);

  const chatList = contacts
    .map((c) => {
      const msgs = messages[c.id] || [];
      return {
        contact: c,
        lastMsg: msgs.length > 0 ? msgs[msgs.length - 1] : null,
      };
    })
    .filter((c) => c.lastMsg)
    .sort((a, b) => (b.lastMsg?.timestamp || 0) - (a.lastMsg?.timestamp || 0));

  return (
    <>
      <div className="wechat-header">
        微信
        <button className="header-right">+</button>
      </div>
      <div className="search-bar">
        <div className="search-bar-inner">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          搜索
        </div>
      </div>
      <div className="page-content" style={{ paddingBottom: 0 }}>
        {chatList.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 80, color: '#999', fontSize: 14 }}>
            暂无聊天
          </div>
        ) : (
          chatList.map(({ contact, lastMsg }) => (
            <div
              key={contact.id}
              className="chat-list-item"
              onClick={() => navigate(`/chat/${contact.id}`)}
            >
              <div className="chat-avatar">
                {contact.avatar.startsWith('data:') ? (
                  <img src={contact.avatar} alt="" />
                ) : (
                  <span style={{ fontSize: 30 }}>{contact.avatar}</span>
                )}
              </div>
              <div className="chat-info">
                <div className="top-row">
                  <span className="name">{contact.name}</span>
                  <span className="time">{lastMsg ? formatTime(lastMsg.timestamp) : ''}</span>
                </div>
                <div className="bottom-row">
                  <span className="preview">
                    {lastMsg?.image ? '[图片] ' : ''}
                    {lastMsg?.text || ''}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
