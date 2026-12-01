'use client';
import { useState, useCallback } from 'react';
import styles from './BranchPage.module.css';
import SafeImg from '@/components/SafeImg/SafeImg';

export default function BranchImage({ stateSlug, cityKey, isCity, initialImage, alt }) {
  const [imageSrc, setImageSrc] = useState(initialImage);
  const [prevInitial, setPrevInitial] = useState(initialImage);

  // Update state if route navigates between cities/states cleanly
  if (initialImage !== prevInitial) {
    setPrevInitial(initialImage);
    setImageSrc(initialImage);
  }

  const handleImageError = useCallback(() => {
    const cityPrefix = isCity && cityKey ? `/images/branches/${stateSlug}-${cityKey}.` : null;
    const stateUrl = `/images/branches/${stateSlug}.jpg`;
    const defaultUrl = '/images/branches/default.jpg';

    if (cityPrefix && imageSrc.startsWith(cityPrefix)) {
      setImageSrc(stateUrl);
    } else if (imageSrc !== defaultUrl && imageSrc.startsWith(`/images/branches/${stateSlug}.`)) {
      setImageSrc(defaultUrl);
    }
  }, [imageSrc, isCity, stateSlug, cityKey]);

  return (
    <SafeImg
      src={imageSrc}
      alt={alt}
      className={styles.heroPhoto}
      onError={handleImageError}
    />
  );
}
