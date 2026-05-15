import { useState, useRef, useCallback } from 'react';

interface ChatInputProps {
  onSend: (text: string, image?: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [text, setText] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSend = useCallback(() => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText('');
  }, [text, disabled, onSend]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  const handleFile = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        onSend('', base64);
        setShowMenu(false);
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    },
    [onSend]
  );

  const handlePickPhoto = () => {
    if (fileRef.current) fileRef.current.click();
  };

  const menuItems = [
    { icon: '🖼️', label: '照片', action: handlePickPhoto, enabled: true },
    { icon: '📷', label: '拍摄', enabled: false },
    { icon: '📹', label: '视频通话', enabled: false },
    { icon: '📌', label: '位置', enabled: false },
    { icon: '🧧', label: '红包', enabled: false },
    { icon: '💳', label: '转账', enabled: false },
    { icon: '🎤', label: '语音输入', enabled: false },
    { icon: '⭐', label: '收藏', enabled: false },
  ];

  return (
    <>
      {/* Attachment menu panel */}
      {showMenu && (
        <div className="attach-panel">
          <div className="attach-grid">
            {menuItems.map((item) => (
              <div
                key={item.label}
                className={`attach-item${item.enabled ? '' : ' disabled'}`}
                onClick={item.enabled ? item.action : undefined}
              >
                <span className="attach-icon-box">{item.icon}</span>
                <span className="attach-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <input
        type="file"
        ref={fileRef}
        accept="image/*"
        className="hidden-input"
        onChange={handleFile}
      />

      {/* Input bar */}
      <div className="chat-input-bar">
        <button className="btn-icon" disabled={disabled}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="1.8">
            <rect x="9" y="1" width="6" height="11" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0" />
            <line x1="12" y1="17" x2="12" y2="23" />
            <line x1="8" y1="23" x2="16" y2="23" />
          </svg>
        </button>

        <div className="input-wrap">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder=""
            rows={1}
            disabled={disabled}
            onFocus={() => setShowMenu(false)}
          />
        </div>

        <button className="btn-icon" disabled={disabled}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="1.8">
            <circle cx="12" cy="12" r="10" />
            <ellipse cx="12" cy="12" rx="3.5" ry="5" />
            <circle cx="9" cy="10" r="1" fill="#666" stroke="none" />
            <circle cx="15" cy="10" r="1" fill="#666" stroke="none" />
            <path d="M8 15c0 0 1.5 2 4 2s4-2 4-2" strokeLinecap="round" />
          </svg>
        </button>

        {text.trim() ? (
          <button className="btn-send-icon" onClick={handleSend} disabled={disabled}>
            发送
          </button>
        ) : (
          <button
            className={`btn-icon${showMenu ? ' active' : ''}`}
            disabled={disabled}
            onClick={() => setShowMenu(!showMenu)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={showMenu ? '#07C160' : '#666'} strokeWidth="1.8">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="7" x2="12" y2="17" />
              <line x1="7" y1="12" x2="17" y2="12" />
            </svg>
          </button>
        )}
      </div>
    </>
  );
}
