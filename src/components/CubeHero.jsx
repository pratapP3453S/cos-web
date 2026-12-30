const FACE_CLASSES = ['face-front', 'face-back', 'face-right', 'face-left', 'face-top', 'face-bottom'];
const GLOW_CELLS = new Set([0, 4, 8]);

export default function CubeHero() {
  return (
    <div className="cube-stage" aria-hidden="true">
      <div className="cube-iso">
        {FACE_CLASSES.map((face, fi) => (
          <div key={face} className={`cube-face ${face}`}>
            {Array.from({ length: 9 }).map((_, idx) => (
              <span
                key={idx}
                className={fi === 0 && idx === 4 ? 'glow' : fi === 4 && GLOW_CELLS.has(idx) && idx === 4 ? 'glow' : ''}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
