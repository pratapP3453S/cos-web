import { useEffect, useState } from 'react';

/**
 * Renders a real screenshot from /screenshots/<file> inside a crisp dark frame.
 * If the image is missing or fails to load, falls back gracefully to a polished
 * placeholder showing the exact filename to drop into public/screenshots/.
 */
export default function ScreenshotFrame({ src, alt, caption, aspect = '16 / 9' }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <figure className="shot-frame">
      <div className="shot-bar">
        <span className="shot-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="shot-title">{alt || 'ContextOS preview'}</span>
      </div>

      {!failed ? (
        <div className="shot-media" style={{ aspectRatio: aspect }}>
          <img
            src={src}
            alt={alt || caption || 'ContextOS screenshot'}
            loading="lazy"
            onError={() => setFailed(true)}
          />
        </div>
      ) : (
        <div className="shot-fallback" style={{ aspectRatio: aspect }}>
          <div className="shot-fallback-badge">SCREENSHOT SLOT</div>
          <strong>{alt || 'Preview image'}</strong>
          <span>
            Drop your real capture at <code>public{src}</code>
          </span>
        </div>
      )}

      {caption && <figcaption className="shot-caption">{caption}</figcaption>}
    </figure>
  );
}
