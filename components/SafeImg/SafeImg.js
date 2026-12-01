'use client';
import { useEffect, useRef } from 'react';

/**
 * SafeImg — Drop-in <img> wrapper that prevents SSR/hydration race conditions.
 * If an image fails before React hydrates, the browser's native error event
 * fires before React attaches onError. Checking `complete && naturalWidth === 0`
 * after mount/src change guarantees fallback handlers still run reliably.
 */
export default function SafeImg({ src, onError, alt = '', ...props }) {
  const imgRef = useRef(null);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  useEffect(() => {
    const img = imgRef.current;
    if (img && onErrorRef.current && img.complete && img.naturalWidth === 0) {
      onErrorRef.current({ target: img, currentTarget: img });
    }
  }, [src]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      onError={onError}
      {...props}
    />
  );
}
