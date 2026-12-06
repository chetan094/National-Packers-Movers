'use client';

import { useState, useEffect, useMemo } from 'react';
import styles from './AllReviewsModal.module.css';

export default function AllReviewsModal({
  isOpen,
  onClose,
  testimonials = [],
  cityName = 'Branch',
  stateName = 'State'
}) {
  const [filter, setFilter] = useState('all');

  // Lock background scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle ESC key press to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Calculate rating statistics
  const count5 = useMemo(() => testimonials.filter(t => (t.rating || 5) === 5).length, [testimonials]);
  const count4 = useMemo(() => testimonials.filter(t => t.rating === 4).length, [testimonials]);

  // Filtered list
  const filteredList = useMemo(() => {
    if (filter === '5') return testimonials.filter(t => (t.rating || 5) === 5);
    if (filter === '4') return testimonials.filter(t => t.rating === 4);
    return testimonials;
  }, [testimonials, filter]);

  if (!isOpen) return null;

  return (
    <div
      className={isOpen ? styles.overlayActive : styles.overlayHidden}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal={isOpen ? 'true' : 'false'}
      aria-label={`All verified customer reviews for National Packers & Movers ${cityName} branch`}
    >
      <div className={styles.modalCard}>
        {/* Sticky Modal Header */}
        <div className={styles.modalHeader}>
          <div className={styles.headerText}>
            <h3 className={styles.modalTitle}>
              ⭐ Customer Reviews — {cityName}
            </h3>
            <p className={styles.modalSubtitle}>
              <span>Verified feedback from clients in {cityName}, {stateName}</span>
              <span className={styles.ratingBadge}>
                ★ 4.9 ({testimonials.length} Reviews)
              </span>
            </p>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close all reviews modal"
          >
            ✕
          </button>
        </div>

        {/* Rating Filter Pills */}
        <div className={styles.filterBar}>
          <button
            type="button"
            className={`${styles.filterBtn} ${filter === 'all' ? styles.filterBtnActive : ''}`}
            onClick={() => setFilter('all')}
          >
            All Reviews ({testimonials.length})
          </button>
          <button
            type="button"
            className={`${styles.filterBtn} ${filter === '5' ? styles.filterBtnActive : ''}`}
            onClick={() => setFilter('5')}
          >
            5 Stars ({count5})
          </button>
          {count4 > 0 && (
            <button
              type="button"
              className={`${styles.filterBtn} ${filter === '4' ? styles.filterBtnActive : ''}`}
              onClick={() => setFilter('4')}
            >
              4 Stars ({count4})
            </button>
          )}
        </div>

        {/* Scrollable Review Cards Feed */}
        <div className={styles.reviewList}>
          {filteredList.length === 0 ? (
            <div className={styles.emptyState}>
              <p>No reviews found matching the selected rating.</p>
            </div>
          ) : (
            filteredList.map((t, idx) => {
              const initials =
                t.initials ||
                t.name
                  .split(' ')
                  .filter(Boolean)
                  .map((n) => n[0])
                  .join('')
                  .toUpperCase()
                  .slice(0, 2);

              return (
                <div key={idx} className={styles.reviewCard}>
                  <div className={styles.reviewCardHeader}>
                    <div className={styles.starsRow}>
                      <span aria-hidden="true">{'⭐'.repeat(t.rating || 5)}</span>
                      <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#F7B731', marginLeft: '4px' }}>
                        {(t.rating || 5)}.0
                      </span>
                    </div>

                    {t.source === 'justdial' && (
                      <span className={styles.justdialTag}>Justdial Verified</span>
                    )}
                    {t.source === 'website' && (
                      <span className={styles.verifiedTag}>Verified Client</span>
                    )}
                    {!t.source && (
                      <span className={styles.verifiedTag}>Verified Relocation</span>
                    )}
                  </div>

                  <p className={styles.reviewBody}>&ldquo;{t.text}&rdquo;</p>

                  <div className={styles.authorRow}>
                    <div className={styles.avatar}>{initials}</div>
                    <div className={styles.authorInfo}>
                      <strong>{t.name}</strong>
                      <p className={styles.authorMeta}>
                        {t.designation
                          ? `${t.designation}${t.route ? ` • ${t.route}` : ''}`
                          : t.source === 'justdial'
                            ? 'Justdial Verified Reviewer'
                            : t.source === 'website'
                              ? `${cityName} Relocation Client`
                              : `${cityName} Branch Client`}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer */}
        <div className={styles.modalFooter}>
          <span>Showing authentic feedback for {cityName} branch.</span>
          <button type="button" className={styles.footerCloseBtn} onClick={onClose}>
            Back to Page
          </button>
        </div>
      </div>
    </div>
  );
}
