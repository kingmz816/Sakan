import { useRef, useState } from "react";

export default function PhotoCarousel({ photos, title }) {
  const [index, setIndex] = useState(0);
  const trackRef = useRef(null);
  const drag = useRef({ startX: 0, dragging: false, delta: 0 });

  if (!photos || photos.length === 0) {
    return (
      <div className="photo-carousel">
        <div className="thumb" style={{ height: "100%" }} />
      </div>
    );
  }

  const clamp = (i) => Math.max(0, Math.min(photos.length - 1, i));
  const goTo = (i) => setIndex(clamp(i));

  const onPointerDown = (e) => {
    drag.current = { startX: e.clientX, dragging: true, delta: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!drag.current.dragging || !trackRef.current) return;
    drag.current.delta = e.clientX - drag.current.startX;
    trackRef.current.style.transition = "none";
    trackRef.current.style.transform = `translateX(calc(-${index * 100}% + ${drag.current.delta}px))`;
  };

  const endDrag = () => {
    if (!drag.current.dragging) return;
    const { delta } = drag.current;
    drag.current.dragging = false;
    if (trackRef.current) trackRef.current.style.transition = "";

    if (Math.abs(delta) > 50) {
      goTo(index + (delta < 0 ? 1 : -1));
    } else if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${index * 100}%)`;
    }
  };

  return (
    <div className="photo-carousel">
      <div
        className="photo-carousel-track"
        ref={trackRef}
        style={{ transform: `translateX(-${index * 100}%)` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {photos.map((p) => (
          <img key={p.id} src={p.image} alt={title} draggable={false} />
        ))}
      </div>

      {photos.length > 1 && (
        <>
          {index > 0 && (
            <button className="carousel-btn prev" onClick={() => goTo(index - 1)} aria-label="Previous photo">
              <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                <path d="M12.7 3.3a1 1 0 010 1.4L7.42 10l5.3 5.3a1 1 0 01-1.42 1.4l-6-6a1 1 0 010-1.4l6-6a1 1 0 011.4 0z" />
              </svg>
            </button>
          )}
          {index < photos.length - 1 && (
            <button className="carousel-btn next" onClick={() => goTo(index + 1)} aria-label="Next photo">
              <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                <path d="M7.3 16.7a1 1 0 010-1.4L12.58 10 7.3 4.7a1 1 0 011.42-1.4l6 6a1 1 0 010 1.4l-6 6a1 1 0 01-1.42 0z" />
              </svg>
            </button>
          )}
          <div className="carousel-dots">
            {photos.map((_, i) => (
              <button
                key={i}
                className={`carousel-dot ${i === index ? "active" : ""}`}
                onClick={() => goTo(i)}
                aria-label={`Go to photo ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export { PhotoCarousel };
