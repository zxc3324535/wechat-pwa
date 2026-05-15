interface AvatarProps {
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Avatar({ src, size = 'md', className = '' }: AvatarProps) {
  const cls = size === 'lg' ? 'profile-avatar-lg' : 'chat-avatar';
  const emojiSize = size === 'lg' ? '40px' : size === 'sm' ? '20px' : '32px';

  return (
    <div className={`${cls} ${className}`}>
      {src ? (
        src.startsWith('data:') ? (
          <img src={src} alt="" />
        ) : (
          <span style={{ fontSize: emojiSize }}>{src}</span>
        )
      ) : (
        <span style={{ fontSize: emojiSize }}>🙂</span>
      )}
    </div>
  );
}
