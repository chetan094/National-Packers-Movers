'use client';

import { useState } from 'react';
import styles from './ParcelQuoteForm.module.css';
import { trackEvent } from '@/lib/analytics';

const PRESET_ITEMS = [
  '1–3 Cartons (Books, Clothes, Luggage)',
  'Student / Bachelor Hostel Kit (3–5 Boxes)',
  '1 Steel Almirah',
  '1 Bed / Mattress',
  'Fridge / Washing Machine / LED TV',
  'Bike / Scooty + 2–3 Luggage Boxes',
  'Other Small Load (Custom Item)',
];

export default function ParcelQuoteForm() {
  const [pickupCity, setPickupCity] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('');
  const [selectedPreset, setSelectedPreset] = useState(PRESET_ITEMS[0]);
  const [customItem, setCustomItem] = useState('');
  const [weightOrQty, setWeightOrQty] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const itemSummary = customItem.trim()
    ? `${selectedPreset} — ${customItem.trim()}`
    : selectedPreset;

  const buildWhatsAppUrl = () => {
    const text =
      `Hi National Packers & Movers, I want a Parcel Delivery quote:\n` +
      `• Pickup: ${pickupCity || 'N/A'}\n` +
      `• Delivery: ${deliveryCity || 'N/A'}\n` +
      `• Item: ${itemSummary}\n` +
      `• Qty/Weight: ${weightOrQty || 'Not specified'}\n` +
      `• Name: ${name || 'N/A'}\n` +
      `• Phone: ${phone || 'N/A'}`;
    return `https://wa.me/919835168368?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!pickupCity.trim() || !deliveryCity.trim() || !name.trim() || !phone.trim()) {
      setStatus('error');
      setErrorMsg('Please fill Pickup City, Delivery City, Name, and Mobile Number.');
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      setStatus('error');
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setStatus('loading');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          from: pickupCity.trim(),
          to: deliveryCity.trim(),
          moveType: 'parcel',
          notes: `Parcel Item: ${itemSummary} | Approx Qty/Weight: ${weightOrQty.trim() || 'Not specified'}`,
          source: 'Parcel Delivery Page',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setStatus('error');
        setErrorMsg(data.error || 'Could not submit request. Please call 9835168368 directly.');
        return;
      }

      trackEvent('quote_submit', 'parcel_delivery_form');
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please try again or call 9835168368.');
    }
  };

  return (
    <div className={styles.formCard} id="parcel-quote-form">
      {status === 'success' ? (
        <div className={styles.successBox}>
          <div className={styles.successIcon}>✅</div>
          <h3 className={styles.successTitle}>Parcel Pickup Request Received!</h3>
          <p className={styles.successText}>
            Thank you, <strong>{name}</strong>. Our parcel desk is calculating your exact corridor rate for{' '}
            <strong>{pickupCity} → {deliveryCity}</strong> ({itemSummary}) and will call you at{' '}
            <strong>{phone}</strong> within 10 minutes.
          </p>
          <div className={styles.successActions}>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              💬 Send Details on WhatsApp
            </a>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setStatus('idle');
                setCustomItem('');
                setWeightOrQty('');
              }}
            >
              Book Another Parcel
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.grid}>
            <div className={styles.field}>
              <label htmlFor="parcel-pickup" className={styles.label}>
                Pickup City *
              </label>
              <input
                id="parcel-pickup"
                type="text"
                className={styles.input}
                placeholder="e.g., Dhanbad, Ranchi, Mumbai..."
                value={pickupCity}
                onChange={(e) => setPickupCity(e.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="parcel-delivery" className={styles.label}>
                Delivery City *
              </label>
              <input
                id="parcel-delivery"
                type="text"
                className={styles.input}
                placeholder="e.g., Delhi, Kolkata, Bangalore..."
                value={deliveryCity}
                onChange={(e) => setDeliveryCity(e.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="parcel-item-select" className={styles.label}>
                What Are You Sending? (Select or Type Below) *
              </label>
              <select
                id="parcel-item-select"
                className={styles.input}
                value={selectedPreset}
                onChange={(e) => setSelectedPreset(e.target.value)}
              >
                {PRESET_ITEMS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="parcel-custom-item" className={styles.label}>
                Custom Item Details (Optional)
              </label>
              <input
                id="parcel-custom-item"
                type="text"
                className={styles.input}
                placeholder="e.g., 2 cartons + 1 almirah or wooden chair"
                value={customItem}
                onChange={(e) => setCustomItem(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="parcel-weight" className={styles.label}>
                Approx. Quantity / Weight (Optional)
              </label>
              <input
                id="parcel-weight"
                type="text"
                className={styles.input}
                placeholder="e.g., 2 boxes ~35 kg (up to 100 kg)"
                value={weightOrQty}
                onChange={(e) => setWeightOrQty(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="parcel-name" className={styles.label}>
                Your Name *
              </label>
              <input
                id="parcel-name"
                type="text"
                className={styles.input}
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor="parcel-phone" className={styles.label}>
                Mobile Number (10 digits) *
              </label>
              <input
                id="parcel-phone"
                type="tel"
                className={styles.input}
                placeholder="e.g., 9835168368"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          {status === 'error' && errorMsg && (
            <div className={styles.errorBox}>{errorMsg}</div>
          )}

          <div className={styles.actions}>
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Submitting...' : '📦 Get Instant Parcel Rate'}
            </button>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-lg"
              onClick={() => trackEvent('whatsapp_click', 'parcel_delivery_form')}
            >
              💬 Send Details on WhatsApp
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
