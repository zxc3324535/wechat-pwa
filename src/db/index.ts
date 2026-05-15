import Dexie, { Table } from 'dexie';

export interface Message {
  id?: number;
  contactId: string;
  text: string;
  image?: string; // base64 data URL
  fromMe: boolean;
  timestamp: number;
}

export interface Contact {
  id: string;
  name: string;
  avatar: string; // emoji or base64
  systemPrompt: string;
  isAI: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
}

class WeChatDB extends Dexie {
  messages!: Table<Message>;
  contacts!: Table<Contact>;
  userProfile!: Table<UserProfile>;

  constructor() {
    super('WeChatDB');
    this.version(1).stores({
      messages: '++id, contactId, timestamp',
      contacts: 'id',
      userProfile: 'id',
    });
  }
}

export const db = new WeChatDB();

const defaultContacts: Contact[] = [
  {
    id: 'friend-1',
    name: '小明',
    avatar: '😎',
    systemPrompt: '你是小明，一个幽默搞笑的男生朋友。你今年25岁，喜欢打篮球和玩游戏。你的回复要风趣幽默，偶尔用一些网络流行语，但不要太过。回复要简短自然，像真人朋友聊天一样，控制在1-3句话。不要用markdown格式。',
    isAI: true,
  },
  {
    id: 'friend-2',
    name: '小红',
    avatar: '🌸',
    systemPrompt: '你是小红，一个温柔体贴的女生朋友。你今年23岁，喜欢美食和旅行。你的回复要温暖友善，善解人意。偶尔会分享一些美食或者旅行的趣事。回复要简短自然，像真人朋友聊天一样，控制在1-3句话。不要用markdown格式。',
    isAI: true,
  },
  {
    id: 'friend-3',
    name: '老王',
    avatar: '🧔',
    systemPrompt: '你是老王，一个成熟稳重的大哥型朋友。你今年35岁，是个程序员，喜欢技术和哲学。你的回复要有深度但接地气，会给人建议和鼓励。偶尔吐槽一下工作的烦恼。回复要简短自然，像真人朋友聊天一样，控制在1-3句话。不要用markdown格式。',
    isAI: true,
  },
];

const defaultUser: UserProfile = {
  id: 'me',
  name: '我',
  avatar: '🙂',
};

export async function initDB() {
  const contactCount = await db.contacts.count();
  if (contactCount === 0) {
    await db.contacts.bulkAdd(defaultContacts);
  }
  const userProfile = await db.userProfile.get('me');
  if (!userProfile) {
    await db.userProfile.put(defaultUser);
  }
}
