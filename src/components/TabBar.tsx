import { useNavigate, useLocation } from 'react-router-dom';

function ChatIcon({ active }: { active: boolean }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <path
        d="M4 3h18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-9l-6 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"
        fill={active ? '#07C160' : 'none'}
        stroke={active ? '#07C160' : '#666'}
        strokeWidth="1.5"
      />
    </svg>
  );
}

function ContactsIcon({ active }: { active: boolean }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <circle
        cx="13" cy="9" r="4"
        fill={active ? '#07C160' : 'none'}
        stroke={active ? '#07C160' : '#666'}
        strokeWidth="1.5"
      />
      <path
        d="M5 22c0-4.418 3.582-8 8-8s8 3.582 8 8"
        fill={active ? '#07C160' : 'none'}
        stroke={active ? '#07C160' : '#666'}
        strokeWidth="1.5"
      />
    </svg>
  );
}

function ProfileIcon({ active }: { active: boolean }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <circle
        cx="13" cy="10" r="4.5"
        fill={active ? '#07C160' : 'none'}
        stroke={active ? '#07C160' : '#666'}
        strokeWidth="1.5"
      />
      <path
        d="M3 24c0-5.523 4.477-10 10-10s10 4.477 10 10"
        fill={active ? '#07C160' : 'none'}
        stroke={active ? '#07C160' : '#666'}
        strokeWidth="1.5"
      />
    </svg>
  );
}

const tabs = [
  { path: '/chats', label: '微信', Icon: ChatIcon },
  { path: '/contacts', label: '通讯录', Icon: ContactsIcon },
  { path: '/profile', label: '我', Icon: ProfileIcon },
];

export default function TabBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const current = location.pathname === '/' ? '/chats' : location.pathname;

  return (
    <div className="tab-bar">
      {tabs.map((tab) => {
        const active = current === tab.path;
        return (
          <div
            key={tab.path}
            className={`tab-item${active ? ' active' : ''}`}
            onClick={() => navigate(tab.path)}
          >
            <span className="tab-icon"><tab.Icon active={active} /></span>
            <span>{tab.label}</span>
          </div>
        );
      })}
    </div>
  );
}
