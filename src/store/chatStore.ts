import { create } from 'zustand';
import { db, Message } from '@/db';

interface ChatState {
  messages: Record<string, Message[]>;
  loading: boolean;
  loadMessages: (contactId: string) => Promise<void>;
  addMessage: (msg: Message) => Promise<void>;
  getChatList: () => { contactId: string; lastMessage?: Message }[];
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: {},
  loading: false,

  loadMessages: async (contactId) => {
    const msgs = await db.messages.where('contactId').equals(contactId).toArray();
    set((s) => ({ messages: { ...s.messages, [contactId]: msgs } }));
  },

  addMessage: async (msg) => {
    const id = await db.messages.add(msg);
    const newMsg = { ...msg, id };
    set((s) => ({
      messages: {
        ...s.messages,
        [msg.contactId]: [...(s.messages[msg.contactId] || []), newMsg],
      },
    }));
  },

  getChatList: () => {
    const { messages } = get();
    const chats: { contactId: string; lastMessage?: Message }[] = [];
    for (const [contactId, msgs] of Object.entries(messages)) {
      if (msgs.length > 0) {
        chats.push({ contactId, lastMessage: msgs[msgs.length - 1] });
      }
    }
    return chats;
  },
}));
