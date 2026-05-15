import { db, Message } from '@/db';

export async function callGrok(
  contactId: string,
  userMessage: string,
  imageBase64?: string
): Promise<string> {
  const contact = await db.contacts.get(contactId);
  if (!contact) return '';

  const history = await db.messages
    .where('contactId')
    .equals(contactId)
    .toArray();

  const systemMsg = {
    role: 'system',
    content: contact.systemPrompt,
  };

  const historyMsgs = history.slice(-20).map((m) => {
    if (m.image) {
      return {
        role: m.fromMe ? 'user' : 'assistant',
        content: [
          { type: 'image_url', image_url: { url: m.image } },
          ...(m.text ? [{ type: 'text', text: m.text }] : []),
        ],
      };
    }
    return {
      role: m.fromMe ? 'user' : 'assistant',
      content: m.text,
    };
  });

  const userContent: any[] = [{ type: 'text', text: userMessage }];
  if (imageBase64) {
    userContent.unshift({
      type: 'image_url',
      image_url: { url: imageBase64 },
    });
  }

  const messages = [
    systemMsg,
    ...historyMsgs,
    { role: 'user', content: userContent.length === 1 ? userMessage : userContent },
  ];

  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, model: 'grok-4.3' }),
  });

  if (!res.ok) {
    throw new Error(`Grok API error: ${res.status}`);
  }

  const data = await res.json();
  return data.content || '';
}
