import { useEffect, useRef, useState } from 'react';

export function GoogleReviewsWidget() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(720);

  useEffect(() => {
    const resize = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data?.type !== 'falcon-reviews-height') return;
      const nextHeight = Number(event.data.height);
      if (Number.isFinite(nextHeight) && nextHeight > 0 && nextHeight < 12000) {
        setHeight(Math.ceil(nextHeight));
      }
    };
    window.addEventListener('message', resize);
    return () => window.removeEventListener('message', resize);
  }, []);

  return (
    <iframe
      ref={frame}
      src={`${import.meta.env.BASE_URL}reviews-widget.html`}
      title="Falcon Contracting Inc. Google reviews"
      loading="lazy"
      className="block w-full border-0"
      style={{ height }}
    />
  );
}
