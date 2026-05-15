import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContactStore } from '@/store/contactStore';
import type { Contact } from '@/db';

const emojiAvatars = ['🙂', '😎', '😊', '🤩', '😺', '🦊', '🐶', '🐱', '🐼', '🐨', '🦁', '🐯'];

export default function Contacts() {
  const navigate = useNavigate();
  const contacts = useContactStore((s) => s.contacts);
  const userProfile = useContactStore((s) => s.userProfile);
  const updateContact = useContactStore((s) => s.updateContact);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [editName, setEditName] = useState('');
  const [showAvatarPick, setShowAvatarPick] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const openEdit = (c: Contact) => {
    setEditingContact(c);
    setEditName(c.name);
  };

  const saveEdit = () => {
    if (!editingContact) return;
    const trimmed = editName.trim();
    if (trimmed) {
      updateContact(editingContact.id, { name: trimmed });
    }
    setEditingContact(null);
    setShowAvatarPick(false);
  };

  const handleAvatarPick = (emoji: string) => {
    if (!editingContact) return;
    updateContact(editingContact.id, { avatar: emoji });
    setShowAvatarPick(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editingContact) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateContact(editingContact.id, { avatar: reader.result as string });
      setShowAvatarPick(false);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <>
      <div className="wechat-header">通讯录</div>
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
        <div
          className="contact-item"
          onClick={() => navigate('/profile')}
        >
          <div className="contact-avatar">
            {userProfile?.avatar?.startsWith('data:') ? (
              <img src={userProfile.avatar} alt="" />
            ) : (
              <span style={{ fontSize: 26 }}>{userProfile?.avatar || '🙂'}</span>
            )}
          </div>
          <div className="contact-name">{userProfile?.name || '我'}</div>
        </div>

        <div className="contact-list-header">AI 朋友</div>

        {contacts
          .filter((c) => c.isAI)
          .map((c) => (
            <div
              key={c.id}
              className="contact-item"
              onClick={() => navigate(`/chat/${c.id}`)}
            >
              <div className="contact-avatar">
                {c.avatar.startsWith('data:') ? (
                  <img src={c.avatar} alt="" />
                ) : (
                  <span style={{ fontSize: 26 }}>{c.avatar}</span>
                )}
              </div>
              <div className="contact-name">{c.name}</div>
              <button
                className="contact-edit-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  openEdit(c);
                }}
              >
                编辑
              </button>
            </div>
          ))}
      </div>

      {/* Edit Contact Modal */}
      {editingContact && (
        <div className="modal-overlay" onClick={() => { setEditingContact(null); setShowAvatarPick(false); }}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">
              {showAvatarPick ? '选择头像' : '编辑联系人'}
            </div>
            <div className="modal-body">
              {showAvatarPick ? (
                <div className="avatar-grid">
                  {emojiAvatars.map((emoji) => (
                    <div
                      key={emoji}
                      className="avatar-option"
                      onClick={() => handleAvatarPick(emoji)}
                    >
                      {emoji}
                    </div>
                  ))}
                  <div className="avatar-upload-btn" onClick={() => fileRef.current?.click()}>
                    📷
                  </div>
                  <input
                    type="file"
                    ref={fileRef}
                    accept="image/*"
                    className="hidden-input"
                    onChange={handleFileUpload}
                  />
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
                    onClick={() => setShowAvatarPick(true)}
                  >
                    <div className="contact-avatar" style={{ width: 48, height: 48 }}>
                      {editingContact.avatar.startsWith('data:') ? (
                        <img src={editingContact.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <span style={{ fontSize: 30 }}>{editingContact.avatar}</span>
                      )}
                    </div>
                    <span style={{ color: '#576b95', fontSize: 14 }}>点击更换头像</span>
                  </div>
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    autoFocus
                    maxLength={20}
                    placeholder="联系人名称"
                  />
                </div>
              )}
            </div>
            <div className="modal-actions">
              <button onClick={() => { setEditingContact(null); setShowAvatarPick(false); }}>
                {showAvatarPick ? '返回' : '取消'}
              </button>
              <button onClick={saveEdit}>确定</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
