interface ImagePreviewProps {
  src: string;
  onClose: () => void;
}

export default function ImagePreview({ src, onClose }: ImagePreviewProps) {
  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      style={{ background: 'rgba(0,0,0,0.9)' }}
    >
      <img
        src={src}
        alt=""
        style={{ maxWidth: '90%', maxHeight: '90%', objectFit: 'contain' }}
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}
