import { useEffect, useRef, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useContactStore } from '@/store/contactStore';
import { useChatStore } from '@/store/chatStore';
import { callGrok } from '@/utils/grok';
import ChatBubble from '@/components/ChatBubble';
import ChatInput from '@/components/ChatInput';

export default function ChatDetail() {
  const { contactId } = useParams<{ contactId: string }>();
  const navigate = useNavigate();
  const contact = useContactStore((s) => s.contacts.find((c) => c.id === contactId));
  const userProfile = useContactStore((s) => s.userProfile);
  const messages = useChatStore((s) => s.messages[contactId || ''] || []);
  const loadMessages = useChatStore((s) => s.loadMessages);
  const addMessage = useChatStore((s) => s.addMessage);

  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contactId) loadMessages(contactId);
  }, [contactId, loadMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = useCallback(
    async (text: string, image?: string) => {
      if (!contactId || sending) return;

      const userMsg = {
        contactId,
        text: image ? ' ' : text,
        image,
        fromMe: true,
        timestamp: Date.now(),
      };
      await addMessage(userMsg);
      setSending(true);

      try {
        const reply = await callGrok(contactId, image ? '看看这张图片' : text, image);
        if (reply) {
          await addMessage({
            contactId,
            text: reply,
            fromMe: false,
            timestamp: Date.now(),
          });
        }
      } catch {
        await addMessage({
          contactId,
          text: '抱歉，消息发送失败了，请稍后重试。',
          fromMe: false,
          timestamp: Date.now(),
        });
      } finally {
        setSending(false);
      }
    },
    [contactId, sending, addMessage]
  );

  if (!contact) {
    return (
      <div className="chat-detail">
        <div className="header-light">
          <button className="back-btn-light" onClick={() => navigate('/chats')}>‹</button>
          未知联系人
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
          联系人不存在
        </div>
      </div>
    );
  }

  return (
    <div className="chat-detail">
      <div className="header-light">
        <button className="back-btn-light" onClick={() => navigate('/chats')}>‹</button>
        {contact.name}
      </div>
      <div className="chat-messages">
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', padding: 60, color: '#bbb', fontSize: 14 }}>
            开始和{contact.name}聊天吧
          </div>
        )}
        {messages.map((msg, i) => (
          <ChatBubble
            key={msg.id || i}
            msg={msg}
            avatar={msg.fromMe ? (userProfile?.avatar || '🙂') : contact.avatar}
          />
        ))}
        {sending && (
          <div className="message-row">
            <div className="message-avatar">
              {contact.avatar.startsWith('data:') ? (
                <img src={contact.avatar} alt="" />
              ) : (
                <span style={{ fontSize: 22 }}>{contact.avatar}</span>
              )}
            </div>
            <div className="message-bubble-wrap">
              <div className="message-bubble" style={{ background: 'white', border: '0.5px solid #e0e0e0', borderRadius: '4px 12px 12px 4px' }}>
                <div className="typing-dots">
                  <span /><span /><span />
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <ChatInput onSend={handleSend} disabled={sending} />
    </div>
  );
}
