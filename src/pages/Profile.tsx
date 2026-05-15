import { useState, useRef } from 'react';
import { useContactStore } from '@/store/contactStore';

const emojiAvatars = ['🙂', '😎', '😊', '🤩', '😺', '🦊', '🐶', '🐱', '🐼', '🐨', '🦁', '🐯'];

export default function Profile() {
  const userProfile = useContactStore((s) => s.userProfile);
  const updateUserProfile = useContactStore((s) => s.updateUserProfile);
  const [showNameEdit, setShowNameEdit] = useState(false);
  const [showAvatarEdit, setShowAvatarEdit] = useState(false);
  const [nameValue, setNameValue] = useState(userProfile?.name || '');
  const fileRef = useRef<HTMLInputElement>(null);

  if (!userProfile) return null;

  const handleSaveName = () => {
    const trimmed = nameValue.trim();
    if (trimmed) {
      updateUserProfile({ name: trimmed });
    }
    setShowNameEdit(false);
  };

  const handlePickAvatar = (emoji: string) => {
    updateUserProfile({ avatar: emoji });
    setShowAvatarEdit(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateUserProfile({ avatar: reader.result as string });
      setShowAvatarEdit(false);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <>
      <div className="wechat-header">我</div>
      <div className="page-content" style={{ paddingBottom: 0 }}>
        <div className="section" style={{ marginTop: 16 }}>
          <div
            className="profile-header-card"
            onClick={() => setShowAvatarEdit(true)}
          >
            <div className="profile-avatar-lg">
              {userProfile.avatar.startsWith('data:') ? (
                <img src={userProfile.avatar} alt="" />
              ) : (
                <span style={{ fontSize: 40 }}>{userProfile.avatar}</span>
              )}
            </div>
            <div className="profile-info">
              <div className="name">{userProfile.name}</div>
              <div className="id">微信号：user_001</div>
            </div>
            <span className="arrow" style={{ fontSize: 20, color: '#bbb' }}>›</span>
          </div>
        </div>

        <div className="section">
          <div
            className="setting-item"
            onClick={() => {
              setNameValue(userProfile.name);
              setShowNameEdit(true);
            }}
          >
            <span className="label">昵称</span>
            <span className="value">{userProfile.name}</span>
            <span className="arrow">›</span>
          </div>
          <div
            className="setting-item"
            onClick={() => setShowAvatarEdit(true)}
          >
            <span className="label">头像</span>
            <span className="arrow">›</span>
          </div>
        </div>
      </div>

      {showNameEdit && (
        <div className="modal-overlay" onClick={() => setShowNameEdit(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">修改昵称</div>
            <div className="modal-body">
              <input
                value={nameValue}
                onChange={(e) => setNameValue(e.target.value)}
                autoFocus
                maxLength={20}
              />
            </div>
            <div className="modal-actions">
              <button onClick={() => setShowNameEdit(false)}>取消</button>
              <button onClick={handleSaveName}>确定</button>
            </div>
          </div>
        </div>
      )}

      {showAvatarEdit && (
        <div className="modal-overlay" onClick={() => setShowAvatarEdit(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">选择头像</div>
            <div className="modal-body">
              <div className="avatar-grid">
                {emojiAvatars.map((emoji) => (
                  <div
                    key={emoji}
                    className="avatar-option"
                    onClick={() => handlePickAvatar(emoji)}
                  >
                    {emoji}
                  </div>
                ))}
                <div
                  className="avatar-upload-btn"
                  onClick={() => fileRef.current?.click()}
                >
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
            </div>
            <div className="modal-actions">
              <button onClick={() => setShowAvatarEdit(false)}>取消</button>
              <button onClick={() => fileRef.current?.click()}>从相册选择</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
