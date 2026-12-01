'use client';
import { useState, useEffect } from 'react';
import { compressImageToWebP, formatBytes } from '@/lib/imageCompressor';

export default function WebpOptimizerCard({ styles }) {
  const [maxWidth, setMaxWidth] = useState(1400);
  const [targetMaxKB, setTargetMaxKB] = useState(220);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    return () => {
      results.forEach((item) => {
        if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
      });
    };
  }, [results]);

  const handleBatchOptimize = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    setProcessing(true);
    setError('');

    const processed = [];
    try {
      for (const file of files) {
        if (!file.type.startsWith('image/')) continue;
        const res = await compressImageToWebP(file, {
          maxWidth: Number(maxWidth),
          targetMaxKB: Number(targetMaxKB),
        });
        processed.push({
          ...res,
          originalName: file.name,
          previewUrl: URL.createObjectURL(res.file),
        });
      }
      if (processed.length === 0) {
        setError('Please select valid image files (JPG, PNG, or WebP).');
      }
      setResults(processed);
    } catch (err) {
      setError(err.message || 'Could not compress one or more images.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <section className={styles.listSection} style={{ marginBottom: '1.5rem' }}>
      <div className={styles.listCard}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <h2 className={styles.listTitle} style={{ margin: 0 }}>⚡ Standalone WebP Image Optimizer</h2>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.85rem', color: 'var(--gray-400)' }}>
              Drop hero posters, branch banners, or heavy JPG/PNG photos to shrink them to sharp KB-sized `.webp` files without visible quality loss.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <select
              className={styles.select}
              value={maxWidth}
              onChange={(e) => setMaxWidth(Number(e.target.value))}
              style={{ width: 'auto', padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
              title="Maximum output width"
            >
              <option value={1200}>Max 1200px (Gallery / Blog)</option>
              <option value={1400}>Max 1400px (Wide Feature)</option>
              <option value={1600}>Max 1600px (Hero Poster)</option>
              <option value={800}>Max 800px (Compact Card)</option>
            </select>
            <select
              className={styles.select}
              value={targetMaxKB}
              onChange={(e) => setTargetMaxKB(Number(e.target.value))}
              style={{ width: 'auto', padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
              title="Target KB ceiling (quality stays >= 76%)"
            >
              <option value={180}>Target ≤ 180 KB</option>
              <option value={220}>Target ≤ 220 KB (Balanced)</option>
              <option value={320}>Target ≤ 320 KB (Ultra Crisp)</option>
            </select>
            <label className={styles.uploadBtnLabel} style={{ cursor: 'pointer' }}>
              {processing ? 'Compressing...' : '🗜️ Select Photos to Compress'}
              <input
                type="file"
                accept="image/*"
                multiple
                className={styles.fileInputHidden}
                onChange={handleBatchOptimize}
                disabled={processing}
              />
            </label>
          </div>
        </div>

        {error && <p className={styles.uploadErrorMsg}>⚠️ {error}</p>}

        {results.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
            {results.map((item, idx) => (
              <div
                key={`${item.file.name}-${idx}`}
                style={{
                  background: 'rgba(8, 12, 18, 0.6)',
                  border: '1px solid rgba(247, 183, 49, 0.25)',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ height: '140px', overflow: 'hidden', background: '#05080d' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.previewUrl}
                    alt={item.file.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff', wordBreak: 'break-all' }}>
                    {item.file.name}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#4ade80', fontWeight: 600 }}>
                    {formatBytes(item.originalSize)} → {formatBytes(item.compressedSize)} {item.format} ({item.savedPercent}% saved)
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>
                    {item.outputWidth}×{item.outputHeight}px · Quality {Math.round(item.qualityUsed * 100)}%
                  </div>
                  <a
                    href={item.previewUrl}
                    download={item.file.name}
                    style={{
                      marginTop: 'auto',
                      display: 'inline-block',
                      textAlign: 'center',
                      padding: '0.5rem 0.75rem',
                      background: 'var(--gold)',
                      color: '#080C12',
                      borderRadius: '6px',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      textDecoration: 'none',
                    }}
                  >
                    ⬇ Download {item.format}
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
