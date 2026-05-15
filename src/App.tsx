import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useContactStore } from '@/store/contactStore';
import TabBar from '@/components/TabBar';
import ChatList from '@/pages/ChatList';
import ChatDetail from '@/pages/ChatDetail';
import Contacts from '@/pages/Contacts';
import Profile from '@/pages/Profile';

const tabRoutes = ['/', '/chats', '/contacts', '/profile'];

function AppContent() {
  const location = useLocation();
  const showTab = tabRoutes.includes(location.pathname);
  const loadData = useContactStore((s) => s.loadData);
  const loading = useContactStore((s) => s.loading);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return (
      <div className="app-container" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div className="typing-dots">
          <span /><span /><span />
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<ChatList />} />
        <Route path="/chats" element={<ChatList />} />
        <Route path="/chat/:contactId" element={<ChatDetail />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      {showTab && <TabBar />}
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
